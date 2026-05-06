# SafeRoute - Complete Installation Guide

## Quick Start (5 Minutes)

### For Windows Users (PowerShell):
```powershell
# 1. Clone the project
git clone <your-repo-url>
cd saferoute

# 2. Install dependencies
pnpm install

# 3. Setup environment variables (copy-paste below into .env.local file)
# Create file: .env.local

# 4. Start dev server
pnpm dev

# 5. Open browser
# http://localhost:3000
```

### For Mac/Linux Users:
```bash
# 1. Clone the project
git clone <your-repo-url>
cd saferoute

# 2. Install dependencies
pnpm install

# 3. Setup environment variables
cp .env.example .env.local
# Edit .env.local with your Supabase keys

# 4. Start dev server
pnpm dev

# 5. Open browser
# http://localhost:3000
```

---

## Step-by-Step Setup

### Prerequisites
- Node.js v18 or higher (https://nodejs.org)
- pnpm (or npm)
- Git
- A code editor (VS Code recommended)

### Installation

**Step 1: Clone Repository**
```bash
git clone <your-repo-url>
cd saferoute
```

**Step 2: Install Dependencies**
```bash
pnpm install
```

This will install all packages:
- Next.js 16 (React framework)
- Supabase (Database & Auth)
- TypeScript (Type safety)
- Tailwind CSS (Styling)
- Lucide Icons (Icons)

**Step 3: Create .env.local File**

In the root directory, create `.env.local`:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://dympzoebzckkiyztcenv.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_JWT_SECRET=your-jwt-secret-here

# Database Connection (Optional, for direct DB access)
POSTGRES_URL=postgresql://...
POSTGRES_URL_NON_POOLING=postgresql://...
```

**Where to get these keys:**
1. Go to https://supabase.com
2. Login to your account
3. Select "SafeRoute" project
4. Go to Settings → API
5. Copy the URLs and keys
6. Paste them in .env.local

**Step 4: Build the Project**
```bash
pnpm build
```

**Step 5: Start Development Server**
```bash
pnpm dev
```

You'll see:
```
▲ Next.js 16.2.4
- Local:        http://localhost:3000
- Environments: .env.local
```

**Step 6: Open in Browser**
```
http://localhost:3000
```

---

## First Time Using SafeRoute

1. **Go to Registration** → http://localhost:3000/auth/register
   - Email: test@example.com
   - Password: Test@123456
   - Name: Your Name
   - Click "Register"

2. **Login** → http://localhost:3000/auth/login
   - Same email and password

3. **Home Dashboard** → http://localhost:3000/app/home
   - Red SOS button
   - Location tracking
   - Emergency features

---

## Available Commands

```bash
# Development (with hot reload)
pnpm dev

# Production build
pnpm build

# Run production build locally
pnpm start

# Check for errors
pnpm lint

# Format code
pnpm format

# Type checking
pnpm typecheck

# Install sharp (for image optimization)
pnpm approve-builds
```

---

## Troubleshooting

### Problem: "Port 3000 already in use"

**Solution:**
```bash
# Find process on port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or start on different port
pnpm dev -- -p 3001
```

### Problem: "Cannot find module '@/components/ui/button'"

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Problem: "Supabase connection error"

**Solution:**
1. Check .env.local has correct URLs
2. Verify Supabase project is running
3. Check network connectivity
4. Verify keys are not expired

### Problem: "TypeScript errors"

**Solution:**
```bash
# Type check and fix
pnpm typecheck

# If still issues, reinstall node_modules
pnpm install --force
```

---

## Project Structure

```
saferoute/
├── app/
│   ├── (root)
│   │   ├── page.tsx           ← Landing page
│   │   ├── layout.tsx         ← Root layout
│   │   └── globals.css        ← Global styles
│   ├── auth/
│   │   ├── login/page.tsx     ← Login
│   │   ├── register/page.tsx  ← Registration
│   │   └── callback/page.tsx  ← OAuth callback
│   ├── app/ (Protected routes)
│   │   ├── home/page.tsx      ← Dashboard
│   │   ├── contacts/page.tsx  ← Emergency contacts
│   │   ├── buddies/page.tsx   ← Buddy system
│   │   ├── incidents/page.tsx ← Incidents
│   │   ├── health/page.tsx    ← Health profile
│   │   ├── safety-tools/page.tsx ← New tools
│   │   ├── navigation/page.tsx    ← Safe routes
│   │   └── ride-tracking/page.tsx ← Ride tracking
│   ├── api/ (Backend endpoints)
│   │   ├── auth/              ← Authentication
│   │   ├── sos/               ← SOS events
│   │   ├── locations/         ← Location tracking
│   │   ├── emergency-contacts/← Contact CRUD
│   │   ├── buddy/             ← Buddy operations
│   │   ├── incidents/         ← Incidents
│   │   ├── rides/             ← Ride tracking
│   │   ├── safety/            ← Safety tools
│   │   └── navigation/        ← Safe routes
│   └── middleware.ts          ← Auth middleware
├── components/
│   ├── ui/                    ← UI components
│   └── safety/                ← Safety feature components
├── lib/
│   ├── supabase/
│   │   ├── client.ts          ← Browser client
│   │   ├── server.ts          ← Server client
│   │   └── proxy.ts           ← Middleware
│   ├── api/
│   │   └── saferoute-client.ts ← API methods
│   └── utils.ts               ← Utilities
├── public/                    ← Static files
├── .env.local                 ← Environment variables
├── .env.example               ← Example config
├── package.json               ← Dependencies
├── tsconfig.json              ← TypeScript config
├── next.config.mjs            ← Next.js config
├── tailwind.config.ts         ← Tailwind config
└── setup.sh                   ← Setup script
```

---

## Testing Features

### 1. Register & Login
- Create account at /auth/register
- Login at /auth/login
- Should redirect to /app/home

### 2. Add Emergency Contact
- Go to /app/contacts
- Click "Add Contact"
- Fill name, phone, relationship
- Click "Save"

### 3. Add Buddy
- Go to /app/buddies
- Click "Request Buddy"
- Enter friend's email
- Friend accepts request

### 4. Trigger SOS
- Go to /app/home
- Click red SOS button
- Location captured
- Contacts notified

### 5. Safety Tools
- Go to /app/safety-tools
- Test Fake Call
- Test Safe Route
- Test Ride Tracking

---

## Database Tables

Available tables in Supabase:
- `users` - User profiles
- `sos_events` - SOS events
- `emergency_contacts` - Emergency contacts
- `buddy_pairs` - Buddy relationships
- `incidents` - Community incidents
- `health_profiles` - Health info
- `sos_notifications` - Notifications sent
- `fake_calls` - Fake call history
- `sms_logs` - SMS sent
- `active_rides` - Active rides
- `ride_tracking_logs` - Ride locations
- `safety_routes` - Calculated safe routes

---

## Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel deploy --prod

# Your app URL: saferoute-xxx.vercel.app
```

### Deploy to Other Platforms

- **Railway**: `railway up --prod`
- **Netlify**: Connect GitHub repo
- **AWS Amplify**: Connect GitHub repo
- **Docker**: `docker build -t saferoute .`

---

## Environment Variables Explained

```env
# NEXT_PUBLIC_SUPABASE_URL
# - Supabase project URL
# - Used by frontend

NEXT_PUBLIC_SUPABASE_ANON_KEY
# - Public anonymous key
# - Used for unauthenticated requests
# - Safe to expose

SUPABASE_SERVICE_ROLE_KEY
# - Server-side super key
# - DO NOT expose to frontend
# - Used in API routes only

SUPABASE_JWT_SECRET
# - Secret for JWT signing
# - DO NOT share

POSTGRES_URL
# - Database connection string
# - For direct database access
```

---

## Support

### Documentation
- Next.js: https://nextjs.org/docs
- Supabase: https://supabase.com/docs
- Tailwind: https://tailwindcss.com/docs
- React: https://react.dev

### Issues
1. Check error logs in terminal
2. Check browser console (F12)
3. Check Supabase dashboard
4. Restart dev server: `pnpm dev`

---

## Next Steps

1. ✅ Install all dependencies
2. ✅ Setup environment variables
3. ✅ Run dev server
4. ✅ Register & login
5. Test all features
6. Add 3rd party integrations (Twilio, Firebase, Google Maps)
7. Deploy to production

---

**Happy coding with SafeRoute! 🚀**
