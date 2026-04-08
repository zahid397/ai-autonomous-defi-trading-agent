

🚀 VerifiForge AI

Autonomous DeFi Trading Agent (AI + Full Stack + Real-time Dashboard)


---

🧠 Overview

VerifiForge AI is an AI-powered autonomous trading system designed to analyze signals, make intelligent decisions, and simulate or execute trades through a modern dashboard interface.

It combines:

🤖 AI reasoning (LLM-based)

📊 Real-time analytics dashboard

🔁 Trade execution logic

🔐 Secure API communication



---

⚙️ Features

📊 Live dashboard (metrics, charts, system status)

🤖 AI-driven trade decisions (BUY/SELL reasoning)

🔁 Manual trade trigger system

🧪 Demo / mock mode for fallback

🔐 API key authentication

⚡ Fast, responsive UI



---

🏗️ Tech Stack

Frontend

React + TypeScript

Vite

Tailwind CSS


Backend

External API (Private Service)

Supabase / PostgreSQL



---

🔒 Backend

The backend for this project is maintained in a private repository.

It handles:

AI decision engine

Trade execution logic

Secure API communication

Data storage (Supabase/PostgreSQL)


This separation ensures better security, scalability, and modular architecture.


---

🏗️ Architecture

Frontend and backend are decoupled, allowing flexible deployment and production-grade scalability.

Frontend (Vercel)
      ↓
API Requests
      ↓
Private Backend (AI + Trading Engine)
      ↓
Database (Supabase)


---

🚀 Getting Started

1. Clone Repository

git clone https://github.com/yourusername/verififorge-ai.git
cd verififorge-ai


---

2. Install Dependencies

npm install


---

3. Run Development Server

npm run dev


---

🔑 Environment Variables

Create .env file:

VITE_API_BASE_URL=http://localhost:8000


---

🔌 API Endpoints

GET /api/status → system status

GET /api/decisions → recent decisions

GET /api/artifacts → trade logs

POST /api/trigger-trade → execute trade

POST /api/chat → AI interaction



---

🧪 Demo Mode

If backend is unavailable, the frontend automatically switches to mock/demo data to ensure a smooth experience.


---

🌐 Deployment

Frontend (Vercel)

Set VITE_API_BASE_URL

Deploy via GitHub



---

⚠️ Disclaimer

This project is for educational and experimental purposes only.
Real trading involves financial risk.


---

👨‍💻 Author

Zahid Hasan


---

⭐ Future Plans

Autonomous AI trading loop

Multi-agent system

Real blockchain integration

SaaS platform (Hender 🚀)



---

❤️ Acknowledgement

Built using AI-assisted development, debugging, and real-world experimentation.


---

🔥 Tagline

> “Build. Test. Iterate. Automate.”



