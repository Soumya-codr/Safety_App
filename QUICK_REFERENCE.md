# SafeRoute - Quick Command Reference

## Start Here (सबसे पहले ये करो)

```bash
cd saferoute
pnpm dev
```

Then open: **http://localhost:3000**

---

## Most Used Commands

### Development
```bash
pnpm dev          # Start dev server (Hot reload)
pnpm build        # Build for production
pnpm start        # Run production build
```

### Database
```bash
# View in Supabase console
https://supabase.com → Projects → SafeRoute → SQL Editor

# Query specific data
SELECT * FROM users;
SELECT * FROM sos_events;
SELECT * FROM emergency_contacts;
```

### Deployment
```bash
vercel deploy --prod     # Deploy to Vercel
npm i -g vercel          # Install Vercel CLI first
```

### Code Quality
```bash
pnpm lint        # Check for errors
pnpm typecheck   # TypeScript checks
pnpm format      # Format code automatically
```

---

## Common Issues & Solutions

**Port 3000 already in use:**
```bash
kill -9 $(lsof -ti:3000)
pnpm dev
```

**Dependencies broken:**
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

**Build errors:**
```bash
pnpm build
# Check for TypeScript errors in output
```

**Database connection fails:**
```
Check .env.local has correct SUPABASE_URL and keys
```

---

## File Locations

- **Pages:** `app/app/*/page.tsx`
- **API Routes:** `app/api/*/route.ts`
- **Components:** `components/`
- **Utilities:** `lib/`
- **Config:** `next.config.mjs`, `tailwind.config.ts`
- **Styles:** `app/globals.css`
- **Environment:** `.env.local`

---

## Important URLs

```
Landing:         http://localhost:3000
Register:        http://localhost:3000/auth/register
Login:           http://localhost:3000/auth/login
Dashboard:       http://localhost:3000/app/home
Contacts:        http://localhost:3000/app/contacts
Buddies:         http://localhost:3000/app/buddies
Incidents:       http://localhost:3000/app/incidents
Health:          http://localhost:3000/app/health
Safety Tools:    http://localhost:3000/app/safety-tools
Navigation:      http://localhost:3000/app/navigation
Ride Tracking:   http://localhost:3000/app/ride-tracking
```

---

## API Endpoints

```
POST   /api/auth/login
POST   /api/auth/register
POST   /api/auth/logout

POST   /api/sos/create
POST   /api/sos/notify
POST   /api/sos/send-sms

GET    /api/emergency-contacts/list
POST   /api/emergency-contacts/create
DELETE /api/emergency-contacts/delete

GET    /api/buddy/list
POST   /api/buddy/request
POST   /api/buddy/accept

GET    /api/locations/update
POST   /api/locations/update

POST   /api/safety/fake-call
GET    /api/rides/track
POST   /api/rides/track
POST   /api/rides/location-update

POST   /api/navigation/safe-route
GET    /api/notifications/list
```

---

## Database Tables

```
users
emergency_contacts
buddy_pairs
sos_events
incidents
health_profiles
sos_notifications
fake_calls
sms_logs
active_rides
ride_tracking_logs
safety_routes
```

---

## Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_JWT_SECRET=
POSTGRES_URL=
POSTGRES_HOST=
POSTGRES_USER=
POSTGRES_PASSWORD=
POSTGRES_DATABASE=
```

---

## Testing Account

```
Email:    test@example.com
Password: Test@123456
```

---

## Git Commands

```bash
git status          # Check changes
git add .           # Stage all changes
git commit -m "msg" # Commit changes
git push            # Push to GitHub
```

---

## Package Manager

```bash
pnpm install <package>    # Add new package
pnpm remove <package>     # Remove package
pnpm list                 # See installed packages
pnpm update               # Update packages
```

---

## Browser DevTools

Press **F12** to open DevTools:
- **Console:** See [v0] debug messages
- **Network:** See API requests
- **Application → Cookies:** See auth token
- **Source:** Browse and debug code

---

## Shortcuts

| Key | Action |
|-----|--------|
| F12 | Open DevTools |
| Ctrl+Shift+I | Open DevTools |
| Ctrl+C | Stop dev server |
| Ctrl+S | Save file |
| Ctrl+/ | Comment code |

---

## Need Help?

Read these files:
- `SETUP_COMPLETE.md` - This setup is complete
- `INSTALLATION.md` - Full installation guide
- `FEATURES_IMPLEMENTED.md` - Feature details

---

## Next Steps

1. Start dev server: `pnpm dev`
2. Open browser: http://localhost:3000
3. Create account
4. Test features
5. Deploy when ready

---

**Everything is ready! Let's build! 🚀**
