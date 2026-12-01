# Interview Preparation Platform

A full-stack AI-powered interview preparation platform that helps students and job seekers analyze their resumes, practice HR and technical interviews, and track their performance over time.

## Features

* **User Authentication**

  * Register and login
  * JWT-based authentication
  * Role-based access control
  * Forgot password and password reset

* **AI Resume Analyzer**

  * Upload PDF resumes
  * ATS score estimation
  * Keyword matching
  * Missing keyword identification
  * Resume strengths and weaknesses
  * Personalized improvement suggestions

* **AI Mock Interviews**

  * HR / Behavioral interviews
  * Technical interviews
  * Role-specific questions
  * AI-generated questions
  * Automated answer scoring
  * Detailed AI feedback

* **Progress Tracking**

  * Interview history
  * Average interview score
  * HR and technical scores
  * Best score
  * Score progression over time

* **Dashboard**

  * Centralized access to resume analysis and interviews
  * Interview statistics
  * Recent activity
 
## Screenshots
<img width="1881" height="657" alt="image" src="https://github.com/user-attachments/assets/3b2b5606-4e94-452e-8fcd-538d05e05f50" />

<img width="732" height="807" alt="image" src="https://github.com/user-attachments/assets/addd284a-ed6f-4a32-9c9d-f5062ccd4f71" />

<img width="1897" height="796" alt="Screenshot 2026-12-01 082503" src="https://github.com/user-attachments/assets/c08b2319-c0d8-465c-8fb9-0ae74156247e" />

<img width="1873" height="591" alt="Screenshot 2026-12-01 082552" src="https://github.com/user-attachments/assets/c1511a4d-3454-4562-a941-50596bdc29d7" />

## Tech Stack

### Frontend

* React.js
* Vite
* CSS

### Backend

* Node.js
* Express.js
* JWT
* Nodemailer

### Database

* MongoDB Atlas

### AI

* Google Gemini API

### Cloud Storage

* Cloudinary

### Development Tools

* Git
* GitHub
* VS Code

## Project Structure

```text
ai-interview-prep/
│
├── client/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── server/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── utils/
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── README.md
```

## Prerequisites

Make sure the following are installed:

* Node.js
* npm
* Git
* MongoDB Atlas account
* Google Gemini API key
* Cloudinary account

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/Pranathign/ai-interview-prep.git
cd ai-interview-prep
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

## Environment Variables

Create a `.env` file inside the `server` folder.

```env
PORT=5000
NODE_ENV=development

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_supported_gemini_model

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

EMAIL_USER=your_gmail_address
EMAIL_PASS=your_gmail_app_password

CLIENT_URL=http://localhost:5173
```

**Important:** Never upload your `.env` file or API keys, database passwords, Cloudinary credentials, or Gmail App Password to GitHub.

## Running the Project

### Start the Backend

From the `server` directory:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

### Start the Frontend

From the `client` directory:

```bash
npm run dev
```

The frontend normally runs on:

```text
http://localhost:5173
```

Open the frontend URL in your browser.

## How It Works

### Resume Analysis

1. User uploads a PDF resume.
2. The backend extracts the resume text.
3. The resume is processed using Gemini AI.
4. The system generates:

   * ATS score
   * Summary
   * Strengths
   * Weaknesses
   * Suggestions
   * Matched keywords
   * Missing keywords
5. The analysis is stored and displayed on the dashboard.

### Mock Interview

1. User selects an interview type.
2. User selects the target role and experience level.
3. Gemini generates interview questions.
4. User answers each question.
5. Gemini evaluates the answers.
6. The system generates scores and feedback.
7. Results are saved to interview history and progress statistics.

## Security

The application uses:

* JWT authentication
* Password hashing
* Protected API routes
* Role-based access control
* Environment variables for sensitive credentials
* Gmail App Passwords instead of storing the user's actual Gmail password

## Future Improvements

* Voice-based interviews
* Real-time speech analysis
* More interview role categories
* Advanced resume formatting suggestions
* Additional AI evaluation metrics
* Production deployment

