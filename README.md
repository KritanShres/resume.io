# Resume.io — AI-Powered Resume Builder

A full-stack web application that lets users create, customize, and export professional resumes with AI-powered content enhancements and multiple templates.

---

## Features

- **Resume Builder** — Build resumes with sections for personal info, professional summary, work experience, education, projects, and skills
- **4 Resume Templates** — Classic, Minimal, Minimal with Image, and Modern
- **AI Enhancements** — Powered by Google Gemini 2.5 Flash to improve professional summaries and job descriptions
- **PDF Import** — Upload an existing resume PDF and have AI parse it into structured fields
- **PDF Export** — Download your resume as a PDF using `react-to-print` (browser print dialog)
- **Profile Images** — Upload and manage profile photos via ImageKit (with background removal support)
- **Public Sharing** — Make a resume publicly accessible via a shareable link
- **Live Preview** — See your resume update in real time as you edit
- **Color Customization** — Choose accent colors for your resume
- **Authentication** — JWT-based auth with HTTP-only cookies and bcrypt password hashing

---

## Tech Stack

### Frontend (`/client`)

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2.6 | UI library |
| Vite | 8.0.12 | Build tool & dev server |
| React Router DOM | 7.15.1 | Client-side routing |
| Redux Toolkit | 2.12.0 | Global state management |
| Tailwind CSS | 4.3.0 | Utility-first styling |
| Axios | 1.16.1 | HTTP client |
| react-to-print | 3.3.0 | PDF export via browser print dialog |
| jsPDF + html2canvas | 4.2.1 / 1.4.1 | PDF generation (legacy, still in deps) |
| Lucide React | 1.16.0 | Icons |
| React Hot Toast | 2.6.0 | Toast notifications |

### Backend (`/server`)

| Technology | Version | Purpose |
|------------|---------|---------|
| Express | 5.2.1 | Web framework |
| MongoDB + Mongoose | 9.6.3 | Database & ODM |
| JSON Web Token | 9.0.3 | Authentication tokens |
| bcrypt | 6.0.0 | Password hashing |
| Multer | 2.1.1 | File uploads |
| ImageKit Node SDK | 7.6.2 | Image hosting & transformation |
| OpenAI SDK | 6.39.1 | AI client (proxied to Gemini) |
| dotenv | 17.4.2 | Environment config |
| nodemon | 3.1.14 | Dev auto-reload |

---

## Project Structure

```
resume-builder/
├── client/                    # React frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── store.js       # Redux store
│   │   │   └── features/
│   │   │       └── authSlice.js
│   │   ├── components/
│   │   │   ├── templates/     # ClassicTemplate, MinimalTemplate, ModernTemplate, MinimalImageTemplate
│   │   │   ├── Navbar.jsx
│   │   │   ├── ResumePreview.jsx      # forwardRef component — ref passed for react-to-print
│   │   │   ├── PersonalInfo.jsx
│   │   │   ├── ProfessionalSummary.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Education.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── ProjectDetail.jsx
│   │   │   ├── TemplateSelector.jsx
│   │   │   └── ColorPicker.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx       # Landing page
│   │   │   ├── Login.jsx      # Auth page
│   │   │   ├── Dashboard.jsx  # Resume list
│   │   │   ├── ResumeBuilder.jsx  # Main editor
│   │   │   └── Preview.jsx    # Public resume view
│   │   ├── configs/
│   │   │   └── api.js         # Axios instance
│   │   └── main.jsx           # App entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── server/                    # Express backend
    ├── configs/
    │   ├── express.config.js  # App setup, middleware, routes
    │   ├── mongodb.config.js  # DB connection
    │   ├── ai.config.js       # Gemini/OpenAI client
    │   ├── imagekit.config.js
    │   └── multer.config.js
    ├── controllers/
    │   ├── user.controller.js
    │   ├── resume.controller.js
    │   └── ai.controller.js
    ├── routes/
    │   ├── user.routes.js
    │   ├── resume.route.js
    │   └── ai.route.js
    ├── models/
    │   ├── user.model.js
    │   └── resume.model.js
    ├── middlewares/
    │   └── auth.middleware.js
    ├── utils/
    │   └── generateTokenAndSetCookie.js
    └── server.js
```

---

## API Reference

### User Routes — `/api/users`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/register` | No | Register a new user |
| POST | `/login` | No | Login and receive JWT cookie |
| GET | `/data` | Yes | Get current user profile |
| GET | `/resumes` | Yes | List all resumes for the user |
| POST | `/logout` | No | Clear auth cookie |

### Resume Routes — `/api/resumes`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/create` | Yes | Create a new resume |
| PUT | `/update` | Yes | Update resume (supports image upload) |
| DELETE | `/delete/:resumeId` | Yes | Delete a resume |
| GET | `/get/:resumeId` | Yes | Fetch a resume by ID |
| GET | `/public/:resumeId` | No | View a publicly shared resume |

### AI Routes — `/api/ai`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/enhanced-pro-sum` | Yes | Enhance professional summary |
| POST | `/enhance-job-desc` | Yes | Enhance job description |
| POST | `/upload-resume` | Yes | Parse a PDF resume into structured data |

---

## Data Models

### User

```js
{
  name: String,         // required
  email: String,        // required, unique
  password: String,     // bcrypt hashed
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Resume

```js
{
  userId: ObjectId,                // ref: User
  title: String,                   // default: "Untitled resume"
  public: Boolean,                 // default: false
  template: String,                // "classic" | "minimal" | "modern" | "minimal-image"
  accent_color: String,            // default: "#3B82F6"
  professional_summary: String,
  skills: [String],
  personal_info: {
    image, full_name, profession,
    email, phone, location, linkedin, website
  },
  experience: [{
    company, position, start_date, end_date, description, is_current
  }],
  project: [{
    name, type, description
  }],
  education: [{
    institution, degree, field, graduation_date, gpa
  }]
}
```

---

## TODO

- [ ] **Email verification** — Send a verification email on registration and require confirmation before allowing login
- [ ] **Password reset** — Allow users to request a password reset link via email and securely update their password

---

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- ImageKit account
- Google AI Studio API key (Gemini)

### 1. Clone the repository

```bash
git clone <repo-url>
cd resume-builder
```

### 2. Set up the server

```bash
cd server
npm install
```

Create `server/.env`:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
OPENAI_API_KEY=your_gemini_api_key
BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai/
OPENAI_MODEL=gemini-2.5-flash
FRONTEND_URL=http://localhost:5173
```

Start the server:

```bash
npm run server    # with auto-reload (nodemon)
# or
npm start         # without auto-reload
```

Server runs on `http://localhost:3000`.

### 3. Set up the client

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_BASE_URL=http://localhost:3000
```

Start the dev server:

```bash
npm run dev
```

Client runs on `http://localhost:5173`.

---

## Scripts

### Client

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

### Server

| Command | Description |
|---------|-------------|
| `npm run server` | Start with nodemon (auto-reload) |
| `npm start` | Start without auto-reload |

---

## Authentication Flow

1. User registers or logs in via `/api/users/login`
2. Server hashes password with bcrypt and validates credentials
3. A JWT is generated and set as an HTTP-only cookie (7-day expiry)
4. The React client dispatches to Redux `authSlice` to store user state
5. Protected routes check the JWT via `auth.middleware.js`
6. On app load, the client calls `/api/users/data` to restore the session from the cookie

---

## Environment Variables Summary

| Variable | Location | Description |
|----------|----------|-------------|
| `VITE_BASE_URL` | client/.env | Backend API base URL |
| `MONGODB_URI` | server/.env | MongoDB connection string |
| `JWT_SECRET` | server/.env | Secret for signing JWTs |
| `NODE_ENV` | server/.env | `development` or `production` |
| `IMAGEKIT_PRIVATE_KEY` | server/.env | ImageKit private API key |
| `OPENAI_API_KEY` | server/.env | Gemini API key (OpenAI-compatible) |
| `BASE_URL` | server/.env | Gemini API base URL |
| `OPENAI_MODEL` | server/.env | Model name (e.g. `gemini-2.5-flash`) |
| `FRONTEND_URL` | server/.env | Allowed CORS origin |
