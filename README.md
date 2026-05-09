# 🤖 AI Resume Analyzer

A full-stack AI-powered resume analysis tool built with **React**, **Node.js**, **Express**, and **Groq LLM**. Upload any PDF resume and get instant, detailed insights including ATS score, skills breakdown, improvement tips, salary insights, and personalized career advice.

---

## ✨ Features

- 📄 **PDF Resume Parsing** — Extract structured text from any text-based PDF
- 🤖 **Groq LLM Integration** — LLaMA 3 model generates deep analysis
- 🎯 **ATS Scoring** — See how well your resume passes applicant tracking systems
- 📊 **Section-by-Section Scoring** — Contact, Education, Experience, Skills, Projects
- 💡 **Strengths & Improvements** — Specific actionable feedback
- 🚀 **Career Advice** — Personalized AI-generated career guidance
- 💼 **Role Recommendations** — Best-fit job titles for your profile
- 💰 **Salary Insight** — Estimated salary range for your level
- 🔐 **Auth System** — JWT-based login/signup with bcrypt password hashing
- 📜 **Analysis History** — Track all your past analyses
- 🌌 **Futuristic UI** — Glassmorphism, 3D tilt cards, particle canvas, animated rings

---

## 🛠 Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18, React Router v6, Vite  |
| Backend   | Node.js, Express.js               |
| AI        | Groq SDK (LLaMA 3 8B)            |
| PDF       | pdf-parse                         |
| Auth      | JWT, bcryptjs                     |
| Storage   | JSON file (users), localStorage (history) |

---

## 📁 Project Structure

```
ai-resume-analyzer/
├── backend/
│   ├── .env.example          # Environment variables template
│   ├── package.json
│   ├── server.js             # Express entry point
│   ├── middleware/
│   │   └── authMiddleware.js # JWT verification
│   ├── routes/
│   │   ├── auth.js           # Login / Signup endpoints
│   │   └── resume.js         # PDF parse + Groq analysis
│   ├── data/
│   │   └── users.json        # Auto-created on first run
│   └── uploads/              # Temp PDF storage (auto-cleaned)
│
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── src/
        ├── main.jsx
        ├── App.jsx            # Routes
        ├── index.css          # Global design system
        ├── context/
        │   └── AuthContext.jsx
        ├── utils/
        │   └── api.js         # Axios instance + interceptors
        ├── components/
        │   ├── Navbar.jsx
        │   ├── ParticleCanvas.jsx   # Neural network particle animation
        │   ├── TiltCard.jsx         # 3D mouse-tracking tilt effect
        │   ├── LoadingOrb.jsx       # Futuristic loading animation
        │   └── AnalysisResult.jsx   # Full analysis display
        └── pages/
            ├── Login.jsx
            ├── Signup.jsx
            ├── Dashboard.jsx
            └── Analyzer.jsx
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ (https://nodejs.org)
- **Groq API Key** — Free at https://console.groq.com

---

### Step 1 — Get a Groq API Key

1. Go to [https://console.groq.com](https://console.groq.com)
2. Sign up for a free account
3. Navigate to **API Keys** → **Create API Key**
4. Copy your API key

---

### Step 2 — Setup the Backend

```bash
cd backend

# Install dependencies
npm install

# Create your .env file
cp .env.example .env
```

Open `backend/.env` and fill in your values:

```env
PORT=5000
JWT_SECRET=any_long_random_string_here_make_it_secure
GROQ_API_KEY=gsk_your_actual_groq_api_key_here
```

Start the backend:

```bash
# Development (auto-restart on changes)
npm run dev

# OR production
npm start
```

You should see:
```
🚀 Server running at http://localhost:5000
📋 Health check: http://localhost:5000/api/health
```

---

### Step 3 — Setup the Frontend

Open a **new terminal**:

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔑 API Endpoints

### Auth
| Method | Endpoint           | Description        | Auth Required |
|--------|--------------------|--------------------|---------------|
| POST   | `/api/auth/signup` | Create account     | ❌            |
| POST   | `/api/auth/login`  | Login              | ❌            |
| GET    | `/api/auth/me`     | Get current user   | ✅            |

### Resume
| Method | Endpoint              | Description          | Auth Required |
|--------|-----------------------|----------------------|---------------|
| POST   | `/api/resume/analyze` | Analyze PDF resume   | ✅            |

### Health
| Method | Endpoint        | Description       |
|--------|-----------------|-------------------|
| GET    | `/api/health`   | API health check  |

---

## 📝 Usage

1. **Sign up** at `/signup` with your name, email, and password
2. **Go to Analyze** page from the navbar
3. **Drag & drop** your resume PDF (or click to browse)
4. Click **⚡ Analyze Resume** and wait 10–30 seconds
5. View your full analysis including:
   - Overall score and ATS score (animated rings)
   - Strengths and improvements
   - Technical/soft/missing skills
   - Section-by-section scores
   - Recommended roles
   - Personalized career advice
6. Go to **Dashboard** to see your analysis history

---

## ⚠️ Important Notes

- **Use text-based PDFs only.** Scanned/image PDFs cannot be parsed.
- The best way to create a PDF is to export from Google Docs, Microsoft Word, or LibreOffice.
- Analysis takes **10–30 seconds** depending on Groq API response time.
- Your Groq free tier gives you **hundreds of free analyses per day**.
- User passwords are hashed with **bcrypt** (12 rounds).
- JWT tokens expire after **7 days**.
- Uploaded PDFs are **deleted immediately** after parsing.

---

## 🎨 UI Features

- **Glassmorphism** cards with backdrop blur
- **Particle canvas** with interactive mouse-repulsion neural network
- **3D tilt cards** that respond to mouse movement
- **Animated score rings** (SVG stroke-dasharray animation)
- **Scan line** effects on featured cards
- **Noise texture** overlay for depth
- **Floating orbs** as ambient background decorations
- **Password strength** indicator on signup
- **Futuristic font pairing**: Syne (display) + Space Grotesk (body)

---

## 🔧 Troubleshooting

**"GROQ_API_KEY is not set"**
→ Make sure you created `backend/.env` from `.env.example` and added your key.

**"Could not extract text from PDF"**
→ Your PDF is image-based (scanned). Export from Word/Google Docs instead.

**"Analysis failed"**
→ Check that your Groq API key is valid and you haven't exceeded rate limits.

**CORS errors in browser**
→ Ensure backend is running on port 5000. The Vite proxy handles CORS in development.

**Port already in use**
→ Change `PORT` in `backend/.env` and update `vite.config.js` proxy target accordingly.

---

## 📄 License

MIT — feel free to use this project for personal or commercial purposes.

---

Built with ❤️ using React, Node.js, Express, and Groq AI.
