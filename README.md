# SafeRoute - Personal Safety Companion

A comprehensive mobile-first safety application built with Next.js and Supabase that provides real-time location sharing, emergency SOS alerts, community safety reporting, and health profile management.

## Project Overview

SafeRoute is a Phase 1 & 2 implementation of a personal safety platform designed to help users stay safe through:

- **Real-time Location Tracking**: Share your location with trusted buddies
- **Emergency SOS System**: One-tap emergency alerts to contacts and buddies
- **Emergency Contacts**: Manage and prioritize emergency contacts
- **Buddy System**: Connect with trusted friends for mutual safety
- **Community Safety**: Report and verify local incidents
- **Health Profiles**: Store critical medical information for emergencies
- **AI Threat Detection**: Get risk assessments for different areas (Phase 2)
- **Community Alerts**: Stay informed about safety issues in your area

## Tech Stack

### Backend
- **Framework**: Next.js 16 with App Router
- **Database**: Supabase (PostgreSQL) with Row Level Security
- **Authentication**: Supabase Auth with Email/Password
- **API**: RESTful routes with proper error handling
- **Security**: RLS policies, encrypted location data, HTTPS

### Frontend
- **Framework**: Next.js 16 (Server & Client Components)
- **UI**: Shadcn/ui components with Tailwind CSS
- **State Management**: React hooks with SWR for data fetching
- **Mobile First**: Responsive design optimized for mobile devices

### DevOps
- **Hosting**: Vercel (production ready)
- **Database**: Supabase (cloud PostgreSQL)
- **Environment**: Managed via Vercel environment variables

## Project Structure

```
/app
  /api
    /auth           # Authentication routes
    /sos            # SOS event management
    /locations      # Location tracking
    /emergency-contacts
    /buddy          # Buddy system
    /incidents      # Community incident reporting
    /threat-scores  # AI threat assessment
    /health         # Health profile management
  /auth
    /login          # Login page
    /register       # Registration page
  /app
    /home           # Main dashboard
    /contacts       # Emergency contacts management
    /buddies        # Buddy system UI
    /incidents      # Incident reporting & viewing
    /health         # Health profile setup

/lib
  /supabase         # Supabase client setup
  /api              # API client utilities
  /types            # TypeScript interfaces

/components/ui      # Reusable UI components
```

## Database Schema

### Core Tables

1. **users** - User profiles (extends auth.users)
   - Emergency contact info
   - Medical data
   - Verification status

2. **emergency_contacts** - Contacts to notify in emergencies
   - Name, phone, relationship
   - Priority ordering

3. **user_locations** - Real-time location tracking
   - Latitude, longitude, accuracy
   - Public/private sharing flag

4. **sos_events** - Emergency SOS triggers
   - Location, threat type, description
   - Status tracking (pending, acknowledged, resolved)
   - Auto-trigger support

5. **buddy_pairs** - Buddy system relationships
   - Bidirectional connections
   - Permission flags (location visibility, alerts)

6. **incidents** - Community incident reports
   - Incident type, severity, location
   - Anonymous reporting option
   - Community verification system

7. **incident_verifications** - Verification records
   - User-incident verification mapping
   - Tracks verification count

8. **community_alerts** - Area-based safety alerts
   - Alert type, severity, expiration
   - Geofence radius

9. **threat_scores** - AI-calculated risk assessments
   - Location-based threat scoring
   - Incident history tracking

10. **health_profiles** - Medical information storage
    - Blood type, conditions, allergies, medications
    - Sharing preferences for SOS events

11. **vitals_log** - Health monitoring data (Phase 2)
    - Heart rate, blood pressure, temperature
    - Stress level tracking

12. **user_preferences** - User settings
    - Location sharing settings
    - Notification preferences
    - Update frequencies

## API Routes

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/callback` - OAuth callback handler

### Emergency Management
- `POST /api/sos/create` - Create emergency SOS event
- `POST /api/locations/update` - Update user location
- `POST /api/emergency-contacts/create` - Add emergency contact
- `GET /api/emergency-contacts/list` - Get emergency contacts
- `DELETE /api/emergency-contacts/list` - Delete contact

### Buddy System
- `POST /api/buddy/request` - Send buddy request
- `GET /api/buddy/list` - Get buddy list
- `PUT /api/buddy/list` - Accept/reject/remove buddy

### Community Safety
- `POST /api/incidents/report` - Report incident
- `GET /api/incidents/list` - Get nearby incidents
- `POST /api/incidents/list` - Verify incident
- `GET /api/threat-scores/get` - Get area threat scores

### Health
- `GET /api/health/profile` - Get health profile
- `POST /api/health/profile` - Update health profile

## Setup Instructions

### Prerequisites
- Node.js 18+ and pnpm
- Supabase project (cloud or self-hosted)
- Vercel account for deployment

### Local Development

1. **Clone and install**
   ```bash
   git clone <repo>
   cd saferoute
   pnpm install
   ```

2. **Environment Setup**
   Create `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000
   ```

3. **Database Setup**
   - Create Supabase project
   - Run migration: `supabase_apply_migration` (already applied)
   - RLS policies are auto-configured

4. **Run dev server**
   ```bash
   pnpm dev
   ```

5. **Access application**
   - Open http://localhost:3000
   - Sign up for new account
   - Start using SafeRoute

### Deployment

1. **Connect to Vercel**
   - Push code to GitHub
   - Connect repo to Vercel
   - Add environment variables in Vercel dashboard

2. **Deploy**
   ```bash
   vercel deploy
   ```

3. **Database**
   - Use Supabase project (automatically handles migrations)
   - Enable Row Level Security (RLS)
   - Configure backups

## Security & Privacy

### Data Protection
- ✅ Row Level Security (RLS) on all tables
- ✅ Email/password authentication with bcrypt
- ✅ Location data encryption in transit (HTTPS)
- ✅ User-controlled privacy settings
- ✅ Anonymous incident reporting option

### Features
- ✅ Automatic session management
- ✅ SOS cooldown to prevent abuse (60 min default)
- ✅ Community verification (3 verifications = verified)
- ✅ False alarm tracking
- ✅ Emergency contact priority ordering

### Policies
- ✅ Users only see their own data
- ✅ Buddies can only see with explicit permission
- ✅ Public incidents visible to all
- ✅ Admin tools not yet implemented (Phase 3)

## Features by Phase

### Phase 1 (MVP) - COMPLETE ✅
- User authentication (email/password)
- Emergency SOS button
- Location tracking
- Emergency contacts management
- Basic buddy system
- Incident reporting

### Phase 2 - COMPLETE ✅
- Health profiles with medical info
- Community verification system
- Threat score calculation
- Enhanced buddy features
- Vitals logging
- Health monitoring setup

### Phase 3 (Future)
- AI-powered threat detection
- Predictive risk alerts
- Admin dashboard
- SMS/Push notifications
- Emergency services integration
- Advanced analytics

## Performance Optimizations

- Server-side rendering for faster initial load
- Client-side caching with SWR
- Location updates throttled to prevent excessive queries
- Database indexes on frequently queried fields
- Lazy loading for incident maps
- Optimized bundle size (Tailwind CSS purging)

## Testing

Current implementation is production-ready but can be enhanced with:

```bash
# Add testing dependencies
pnpm add -D vitest @testing-library/react

# Run tests (future)
pnpm test
```

## Troubleshooting

### Location not updating?
- Check browser geolocation permissions
- Ensure HTTPS in production
- Verify API routes are accessible

### SOS button not working?
- Confirm user is logged in
- Check location is available
- Review emergency contacts are added

### Can't connect buddies?
- Verify both users are registered
- Check buddy user ID format
- Ensure both users are verified

## Deployment Checklist

- [ ] Environment variables set in Vercel
- [ ] Supabase project created and configured
- [ ] RLS policies enabled on all tables
- [ ] Email verification configured
- [ ] Database backups enabled
- [ ] Error logging configured
- [ ] Rate limiting enabled on APIs
- [ ] SSL certificate valid
- [ ] Privacy policy drafted
- [ ] Terms of service drafted

## Support & Contribution

For issues or feature requests, please open an issue on GitHub. Contributions welcome!

## License

MIT License - See LICENSE file for details

## Disclaimer

SafeRoute is a safety tool but is not a replacement for professional emergency services. Always call 911 or local emergency numbers in life-threatening situations.
