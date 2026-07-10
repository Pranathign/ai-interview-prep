# AI Interview Preparation Platform

Full-stack MERN app: AI resume analysis with ATS scoring, AI-driven HR & technical mock interviews with per-answer feedback, progress tracking, and an admin panel.

## Tech stack
- **Frontend:** React (Vite), Tailwind CSS, React Router, Recharts, Axios
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, Multer
- **AI:** Google Gemini API (free tier)
- **Storage:** Cloudinary (free tier) for resume PDFs
- **Email:** Nodemailer + Gmail App Password (free) for password reset

## Local setup

### 1. Backend
```bash
cd server
cp .env.example .env   # fill in your keys
npm install
npm run dev            # http://localhost:5000
```

### 2. Frontend
```bash
cd client
cp .env.example .env   # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev            # http://localhost:5173
```

### 3. Make yourself admin
Register through the UI, then in MongoDB Atlas (Browse Collections → users) change your document's `role` from `"user"` to `"admin"`.

## Free services used
| Service | Free tier | Used for |
|---|---|---|
| MongoDB Atlas M0 | 512 MB | Database |
| Google Gemini (AI Studio) | Free API key | Question generation, evaluation, resume analysis |
| Cloudinary | 25 credits/mo | Resume PDF storage |
| Gmail App Password | Free | Password-reset emails |
| Render | Free web service | Backend hosting |
| Vercel | Hobby plan | Frontend hosting |

## API overview
| Method | Route | Auth | Purpose |
|---|---|---|---|
| POST | /api/auth/register | – | Create account |
| POST | /api/auth/login | – | Login, returns JWT |
| GET | /api/auth/me | user | Current user |
| POST | /api/auth/forgot-password | – | Email reset link |
| POST | /api/auth/reset-password/:token | – | Set new password |
| POST | /api/resumes/upload | user | Upload PDF + AI analysis + ATS score |
| GET | /api/resumes | user | List my analyses |
| DELETE | /api/resumes/:id | user | Delete analysis |
| POST | /api/interviews/start | user | Generate 5 AI questions |
| PUT | /api/interviews/:id/answer | user | Save an answer |
| POST | /api/interviews/:id/finish | user | AI evaluation + scores |
| GET | /api/interviews | user | History |
| GET | /api/interviews/progress | user | Progress stats |
| GET | /api/interviews/:id | user | Full feedback |
| GET | /api/admin/stats | admin | Platform stats |
| GET | /api/admin/users | admin | All users |
| PUT | /api/admin/users/:id/role | admin | Promote/demote |
| DELETE | /api/admin/users/:id | admin | Delete user + data |
