const express = require('express');
const multer = require('multer');
const pdfParse = require('pdf-parse');
const fs = require('fs');
const path = require('path');
const Groq = require('groq-sdk');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// ── Groq client ───────────────────────────────────────────────────────────────
const getGroqClient = () => {
  if (!process.env.GROQ_API_KEY) {
    throw new Error('GROQ_API_KEY is not set. Please add it to your .env file.');
  }
  return new Groq({ apiKey: process.env.GROQ_API_KEY });
};

// ── Multer config ─────────────────────────────────────────────────────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../uploads')),
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-z0-9.]/gi, '_').toLowerCase();
    cb(null, `${Date.now()}-${safeName}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are accepted.'));
    }
  },
});

// ── Groq prompt ───────────────────────────────────────────────────────────────
const buildPrompt = (resumeText) => `
You are a world-class HR analyst, career coach, and ATS expert with 20+ years of experience.
Analyze the resume below and return ONLY a valid JSON object — no markdown, no explanation, no preamble.

Resume:
"""
${resumeText.substring(0, 7000)}
"""

Return this exact JSON structure (fill all fields accurately):

{
  "candidateName": "Full name from resume or 'Unknown'",
  "overallScore": <integer 0-100, holistic quality score>,
  "experienceLevel": "<one of: Fresher | Junior | Mid-Level | Senior | Expert>",
  "totalExperience": "<e.g. '3 years 2 months' or 'No experience'>",
  "summary": "<2-3 sentence professional summary of the candidate>",
  "currentRole": "<most recent job title or 'N/A'>",
  "educationLevel": "<Diploma | Bachelor's | Master's | PhD | Other>",

  "skills": {
    "technical": ["skill1", "skill2", "skill3"],
    "soft": ["skill1", "skill2"],
    "tools": ["tool1", "tool2"],
    "missing": ["important skill they lack for their target role"]
  },

  "sections": {
    "contact":    { "score": <0-100>, "feedback": "<one sentence>" },
    "education":  { "score": <0-100>, "feedback": "<one sentence>" },
    "experience": { "score": <0-100>, "feedback": "<one sentence>" },
    "skills":     { "score": <0-100>, "feedback": "<one sentence>" },
    "projects":   { "score": <0-100>, "feedback": "<one sentence>" },
    "formatting": { "score": <0-100>, "feedback": "<one sentence>" }
  },

  "strengths": [
    "<specific strength 1>",
    "<specific strength 2>",
    "<specific strength 3>",
    "<specific strength 4>"
  ],

  "improvements": [
    "<actionable improvement 1>",
    "<actionable improvement 2>",
    "<actionable improvement 3>",
    "<actionable improvement 4>"
  ],

  "atsScore": <integer 0-100, ATS compatibility score>,
  "atsKeywordDensity": "<Low | Medium | High>",
  "atsTips": [
    "<ATS optimization tip 1>",
    "<ATS optimization tip 2>",
    "<ATS optimization tip 3>"
  ],

  "recommendedRoles": ["role1", "role2", "role3", "role4"],

  "salaryInsight": "<estimated salary range for their profile, e.g. '$60k-$80k USD annually'>",

  "careerAdvice": "<2-3 sentences of personalized, honest career advice for this specific candidate>",

  "industryFit": ["industry1", "industry2", "industry3"],

  "certificationSuggestions": ["cert1", "cert2", "cert3"],

  "redFlags": ["<any concern if found, else empty array>"]
}
`;

// ── POST /api/resume/analyze ──────────────────────────────────────────────────
router.post('/analyze', authMiddleware, upload.single('resume'), async (req, res) => {
  const filePath = req.file?.path;

  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded. Please attach a PDF resume.' });
    }

    // 1. Parse PDF
    const dataBuffer = fs.readFileSync(filePath);
    let pdfData;
    try {
      pdfData = await pdfParse(dataBuffer);
    } catch (parseErr) {
      return res.status(422).json({
        message: 'Could not read the PDF. Make sure the file is not corrupted or password-protected.',
      });
    }

    const resumeText = pdfData.text?.trim();
    if (!resumeText || resumeText.length < 50) {
      return res.status(422).json({
        message:
          'Very little text was extracted. Your PDF may be image-based (scanned). Please use a text-based PDF.',
      });
    }

    // 2. Send to Groq
    const groq = getGroqClient();
    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content:
            'You are an expert resume analyzer. Return ONLY valid raw JSON with no markdown formatting, no backticks, and no extra text.',
        },
        {
          role: 'user',
          content: buildPrompt(resumeText),
        },
      ],
      temperature: 0.2,
      max_tokens: 2500,
    });

    const rawText = completion.choices[0]?.message?.content || '';

    // 3. Extract and parse JSON
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error('Raw Groq response:', rawText);
      throw new Error('AI returned an unexpected format. Please try again.');
    }

    let analysis;
    try {
      analysis = JSON.parse(jsonMatch[0]);
    } catch {
      throw new Error('Failed to parse AI analysis. Please try again.');
    }

    // 4. Clean up uploaded file
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    // 5. Return result
    res.json({
      success: true,
      analysis,
      fileName: req.file.originalname,
      analyzedAt: new Date().toISOString(),
      pageCount: pdfData.numpages,
      wordCount: resumeText.split(/\s+/).length,
    });
  } catch (err) {
    if (filePath && fs.existsSync(filePath)) fs.unlinkSync(filePath);
    console.error('Resume analysis error:', err.message);
    res.status(500).json({
      message: err.message || 'Analysis failed. Please try again.',
    });
  }
});

// ── Multer error handler ──────────────────────────────────────────────────────
router.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ message: 'File too large. Maximum size is 5 MB.' });
    }
    return res.status(400).json({ message: err.message });
  }
  if (err) return res.status(400).json({ message: err.message });
  next();
});

module.exports = router;
