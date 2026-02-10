# JobHub Sri Lanka - Job Portal MVP

A professional job portal built with Next.js, TypeScript, and Firebase for Sri Lankan job seekers and employers.

## Features

### For Job Seekers
- ✅ Create profile with skills, education, and experience
- ✅ Upload CV (PDF format)
- ✅ Browse and search jobs with advanced filters
- ✅ Save jobs for later
- ✅ Apply to jobs with cover letter
- ✅ Track application status
- ✅ View application history

### For Employers
- ✅ Create company profile
- ✅ Post job listings
- ✅ Edit and close jobs
- ✅ View applicants
- ✅ Shortlist and reject candidates
- ✅ Manage company information

### For Admins
- ✅ Approve/reject employer accounts
- ✅ Approve/reject job posts
- ✅ Block users
- ✅ View dashboard with statistics

## Tech Stack

- **Frontend**: Next.js 16 (App Router), TypeScript, Tailwind CSS
- **Backend**: Firebase (Authentication, Firestore, Storage)
- **UI Components**: Custom components with Lucide icons
- **Forms**: React Hook Form with Zod validation
- **Deployment**: Vercel

## Project Structure

```
d:/projects/job-portal/
├── app/                          # Next.js App Router pages
│   ├── admin/                    # Admin dashboard
│   ├── companies/                # Companies listing
│   ├── dashboard/
│   │   ├── employer/             # Employer dashboard
│   │   └── job-seeker/           # Job seeker dashboard
│   ├── jobs/                     # Job listings and details
│   ├── login/                    # Login page
│   ├── onboarding/               # Onboarding flows
│   │   ├── employer/
│   │   └── job-seeker/
│   ├── register/                 # Registration page
│   ├── layout.tsx                # Root layout with AuthProvider
│   ├── page.tsx                  # Home page
│   └── globals.css               # Global styles
├── src/
│   ├── components/
│   │   ├── layout/               # Header, Footer
│   │   └── ui/                   # Reusable UI components
│   ├── lib/
│   │   ├── auth/                 # Authentication logic
│   │   ├── firebase/             # Firebase configuration
│   │   └── firestore/            # Firestore helpers
│   └── types/                    # TypeScript type definitions
├── firestore.rules               # Firestore security rules
├── storage.rules                 # Storage security rules
└── .env.local.example            # Environment variables template
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Firebase project created
- Git installed

### 1. Clone and Install

```bash
cd d:/projects/job-portal
npm install
```

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use existing one
3. Enable the following services:
   - **Authentication** → Email/Password provider
   - **Firestore Database** → Create database in production mode
   - **Storage** → Create default bucket

4. Get your Firebase configuration:
   - Go to Project Settings → General
   - Scroll to "Your apps" → Web app
   - Copy the configuration

### 3. Environment Variables

Create `.env.local` file in the root directory:

```bash
cp .env.local.example .env.local
```

Fill in your Firebase credentials:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 4. Deploy Firebase Rules

Install Firebase CLI:
```bash
npm install -g firebase-tools
```

Login and initialize:
```bash
firebase login
firebase init
```

Select:
- Firestore
- Storage

Deploy security rules:
```bash
firebase deploy --only firestore:rules
firebase deploy --only storage:rules
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [Vercel](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

5. Add Environment Variables:
   - Copy all variables from `.env.local`
   - Add them in Vercel project settings

6. Click "Deploy"

### 3. Post-Deployment

1. Update Firebase Authentication:
   - Go to Firebase Console → Authentication → Settings
   - Add your Vercel domain to authorized domains

2. Test the deployment:
   - Create test accounts for each role
   - Test all major features

## User Roles & Access

### Job Seeker
- Register → Complete profile → Browse jobs → Apply

### Employer
- Register → Create company profile → Wait for approval → Post jobs

### Admin
- Manually create admin account in Firebase Console:
  ```javascript
  // In Firestore, create document in 'users' collection
  {
    email: "admin@jobhub.lk",
    role: "admin",
    name: "Admin User",
    createdAt: <timestamp>,
    updatedAt: <timestamp>
  }
  ```

## Firebase Collections Schema

### users
```javascript
{
  id: string,
  email: string,
  role: "job_seeker" | "employer" | "admin",
  createdAt: timestamp,
  updatedAt: timestamp,
  isBlocked: boolean,
  // Job Seeker specific
  name?: string,
  skills?: string[],
  cvUrl?: string,
  // Employer specific
  companyId?: string,
  status?: "pending" | "approved" | "rejected"
}
```

### companies
```javascript
{
  id: string,
  name: string,
  description: string,
  logo?: string,
  location: string,
  employerId: string,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### jobs
```javascript
{
  id: string,
  title: string,
  description: string,
  category: string,
  location: string,
  isRemote: boolean,
  jobType: string,
  salaryRange?: { min: number, max: number },
  experienceLevel: string,
  companyId: string,
  employerId: string,
  status: "pending" | "approved" | "closed",
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### applications
```javascript
{
  id: string,
  jobId: string,
  jobSeekerId: string,
  employerId: string,
  status: "pending" | "shortlisted" | "rejected",
  coverLetter?: string,
  cvUrl: string,
  appliedAt: timestamp
}
```

### savedJobs
```javascript
{
  id: string,
  jobId: string,
  jobSeekerId: string,
  savedAt: timestamp
}
```

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Key Features Implementation

### Authentication
- Email/Password authentication via Firebase Auth
- Role-based access control (Job Seeker, Employer, Admin)
- Protected routes with middleware
- Separate onboarding flows

### File Uploads
- CV uploads (PDF only, max 5MB) to Firebase Storage
- Company logo uploads (images only, max 2MB)
- Secure file access with Storage rules

### Search & Filters
- Job search by keywords
- Filter by category, location, job type, experience level
- Remote job filtering
- Salary range filtering

### Real-time Updates
- Firestore real-time listeners for job updates
- Application status updates
- Dashboard statistics

## Security

- Firestore security rules enforce role-based access
- Storage rules validate file types and sizes
- User authentication required for protected routes
- Input validation with Zod schemas

## Future Enhancements

- Email notifications for applications
- Advanced search with Algolia
- Chat between employers and candidates
- Resume builder
- Job recommendations with AI
- Analytics dashboard
- Mobile app (React Native)

## Support

For issues or questions:
- Create an issue on GitHub
- Email: support@jobhub.lk

## License

MIT License - feel free to use this project for your own purposes.

---

Built with ❤️ for Sri Lankan job seekers and employers
