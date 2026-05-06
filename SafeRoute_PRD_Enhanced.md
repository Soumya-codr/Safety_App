# SafeRoute — Enhanced PRD
## Women Safety Mobile Application

**Product Requirements Document Version 2.0 | May 2026**

| Attribute | Value |
|-----------|-------|
| Document Type | Product Requirements Document (PRD) — Enhanced |
| Product Name | SafeRoute — Women Safety App |
| Version | 2.0 |
| Status | Draft — For Review & Enhancement |
| Author(s) | SafeRoute Development Team |
| Last Updated | May 2026 |
| Platform | Android & iOS (React Native / Expo) |
| Target Release | Q3 2026 (Phase 1), Ongoing |

---

## 1. Executive Summary

SafeRoute is a personal safety mobile application designed specifically for women in India. It combines real-time location sharing, one-touch SOS alerts, journey monitoring, AI-powered threat detection, health monitoring, and community safety reporting into a single, privacy-first platform that works even in low-connectivity environments.

According to NCRB 2023 data, crimes against women in India crossed 4.45 lakh reported cases, with a significant proportion occurring during commutes and in public spaces. Existing safety tools are either too complex to use under stress, dependent on internet connectivity, or require cloud accounts that compromise user privacy.

**SafeRoute v2.0** addresses these gaps with an enhanced feature set that includes:
- **Intelligent threat detection** using behavioral analysis and environmental anomaly detection
- **Health & wellness integration** for emergency medical information and vitals sharing
- **Community-driven safety intelligence** through buddy systems and crowdsourced incident reporting
- Lean, offline-capable architecture built on React Native (Expo), using device-local storage and SMS as the primary alert channel

This ensures the app works when it matters most—with minimal connectivity and maximum privacy.

---

## 2. Problem Statement

### 2.1 Core Problem
Women face real and perceived safety risks during daily activities—late-night travel, solo commutes, meetings with strangers, and unfamiliar locations. When an unsafe situation arises, they need a way to:
1. Alert trusted contacts instantly, without drawing attention
2. Depend on a system that works without stable internet connectivity
3. Access safety information that goes beyond their immediate network
4. Manage their health and emergency medical context
5. Contribute to community knowledge about safe/unsafe areas and patterns

### 2.2 Primary Pain Points
- Calling or texting for help is slow and conspicuous in a threatening situation
- Most safety apps require internet/data connectivity to function
- Existing SOS features are buried deep in phone settings, not accessible in seconds
- No easy way to share a live location without revealing device credentials
- Users forget to inform contacts when traveling alone
- No community-sourced safety information for unfamiliar areas
- Limited awareness of patterns (repeat offenders, high-risk times, danger zones)
- Emergency responders lack critical health information (allergies, medications, medical conditions)
- No mechanism for users to learn from peer experiences or validate safety concerns

### 2.3 Market Context
- India has 750M+ smartphone users; women account for ~35% (growing rapidly)
- Bengaluru, Delhi, Mumbai, Hyderabad—urban professional women are the highest-risk and highest-awareness demographic
- Competitor apps (Nirbhaya, bSafe, Shake2Safety) lack offline capability, health integration, or strong community features
- No dominant player has achieved strong retention—opportunity for a well-designed product with comprehensive feature depth

---

## 3. Goals & Non-Goals

### 3.1 Product Goals (v2.0)
- **Core Safety**: Enable a user to send an SOS alert with location in under 3 seconds
- **Offline First**: Work fully offline—core features must not require internet
- **Privacy by Default**: No account required, no cloud upload of personal data
- **Accessibility**: Be accessible to users with limited digital literacy; support Indian regional languages (Tamil, Hindi, Telugu, Kannada)
- **Intelligent Safety**: Detect anomalies in user behavior and environmental patterns to provide proactive alerts
- **Health Integration**: Capture and share critical medical information during emergencies
- **Community Trust**: Build community-driven safety intelligence through verified incident reporting and buddy systems
- **Retention**: Achieve a Day-30 retention rate of 25%+ (benchmark: category average is ~8%)
- **Sustainability**: Achieve a Day-90 retention rate of 15%+ with community features as primary engagement driver

### 3.2 Non-Goals (v1.0 – v2.0)
- Real-time video streaming or live audio calls between users
- Integration with police emergency services (112)—regulatory complexity deferred to Phase 4
- Wearable device support (smartwatch SOS)—Phase 4
- AI-based threat detection using camera or microphone—privacy-sensitive, deferred
- Monetization features—app will be free with no ads
- Integration with ride-sharing or navigation apps (Phase 3+)
- Machine learning model inference on-device (Phase 3+)

---

## 4. Target Users

### 4.1 Primary Personas

**Persona 1 — Priya, Urban Professional (26)**
- Works at an IT firm in Bengaluru
- Commutes by cab at odd hours
- Uses apps comfortably
- Wants a discreet way to share live location with her mother without calling
- Pain point: Her current method is to share WhatsApp Live Location manually, which takes 15+ seconds
- **v2.0 Interest**: Wants to receive alerts when her movements match unusual patterns; wants her mother to know her emergency medical information

**Persona 2 — Meera, College Student (20)**
- Studies in Chennai
- Travels alone on public transport
- Moderately tech-savvy
- Needs something that works with 1 tap and doesn't require internet
- Tried existing apps but stopped using them because they were complicated
- **v2.0 Interest**: Wants to connect with other women on campus for buddy system; wants to report incidents anonymously to help others

**Persona 3 — Lakshmi, Working Mother (34)**
- School teacher in Hyderabad
- Rides a two-wheeler
- Less tech-savvy
- Needs simplicity above all
- Wants her husband and brother to know if she doesn't reach home on time
- **v2.0 Interest**: Wants her family to know about her chronic conditions and medications in case of emergency; wants to learn about safe routes home

**Persona 4 — Aadhya, Safety Advocate (28)** *(New)*
- NGO worker focused on women's safety in Pune
- Tech-savvy and community-oriented
- Wants to help distribute the app and gather safety data for advocacy
- Pain point: Existing tools don't allow aggregation of insights without invading privacy
- **v2.0 Interest**: Wants to use SafeRoute's community heatmap to identify patterns and advocate for policy changes

### 4.2 Secondary Users
- Parents/guardians who are 'receiving contacts' of alerts
- NGOs and safety organizations distributing the app to communities
- Researchers studying women's safety patterns (anonymized data only)
- Local government bodies interested in public safety insights

---

## 5. Feature Requirements (Enhanced)

### 5.1 Feature Priority Matrix — Comprehensive View

| ID | Feature | Category | Priority | Effort | Phase |
|----|----|----|----|----|----|
| **Core Safety (Existing)** | | | | | |
| F-01 | One-tap SOS with location SMS | Safety | P0 | Low | Phase 1 |
| F-02 | SOS countdown (5s) + cancel | Safety | P0 | Low | Phase 1 |
| F-03 | Shake-to-SOS (accelerometer) | Safety | P0 | Low | Phase 1 |
| F-04 | Trusted contacts management | Safety | P0 | Low | Phase 1 |
| F-05 | Live map with current location | Safety | P0 | Medium | Phase 1 |
| F-06 | Fake incoming call (decoy exit) | Safety | P1 | Low | Phase 1 |
| F-07 | Background location tracking | Safety | P0 | Medium | Phase 1 |
| F-08 | Journey mode with ETA alerts | Safety | P1 | Medium | Phase 2 |
| F-09 | Timed check-in system | Safety | P1 | Low | Phase 2 |
| F-10 | Geofenced safe zones | Safety | P1 | Medium | Phase 2 |
| F-11 | Route history (local) | Safety | P2 | Low | Phase 2 |
| F-14 | Multi-language UI (5 languages) | Safety | P1 | Medium | Phase 2 |
| **AI & Smart Safety (New)** | | | | | |
| F-20 | Behavioral anomaly detection | AI Safety | P1 | High | Phase 2 |
| F-21 | Location pattern learning | AI Safety | P1 | High | Phase 2 |
| F-22 | Risk score & proactive alerts | AI Safety | P1 | Medium | Phase 2 |
| F-23 | Unusual activity detection (time/place) | AI Safety | P2 | Medium | Phase 3 |
| F-24 | Threat confidence scoring | AI Safety | P2 | High | Phase 3 |
| F-25 | Predictive risk notifications | AI Safety | P2 | High | Phase 3 |
| **Health & Wellness (New)** | | | | | |
| F-30 | Emergency medical profile | Health | P0 | Low | Phase 1 |
| F-31 | Medical history & allergies | Health | P1 | Low | Phase 2 |
| F-32 | Emergency contact medical info sharing | Health | P1 | Low | Phase 2 |
| F-33 | Vitals tracking integration (optional wearable sync) | Health | P2 | High | Phase 3 |
| F-34 | Medication reminders & tracking | Health | P2 | Medium | Phase 3 |
| F-35 | Health emergency protocol (custom actions) | Health | P2 | Medium | Phase 3 |
| **Community & Social (New)** | | | | | |
| F-40 | Buddy system (buddy pairing & status) | Community | P1 | Medium | Phase 2 |
| F-41 | Buddy check-in alerts | Community | P1 | Medium | Phase 2 |
| F-42 | Incident reporting (anonymous) | Community | P2 | Medium | Phase 2 |
| F-43 | Community safety heatmap | Community | P2 | High | Phase 3 |
| F-44 | Incident trend analysis | Community | P2 | High | Phase 3 |
| F-45 | Community alert propagation | Community | P2 | Medium | Phase 3 |
| F-46 | Verified incident badges | Community | P2 | Medium | Phase 3 |
| **Advanced** | | | | | |
| F-12 | Community safety heatmap (v1) | Advanced | P2 | High | Phase 3 |
| F-13 | Voice-activated SOS | Advanced | P2 | High | Phase 3 |
| F-15 | Offline map tile caching | Advanced | P2 | High | Phase 3 |

**Priority Key**: P0 = Must have (MVP blocker) | P1 = Should have | P2 = Nice to have

---

### 5.2 Feature Specifications (Enhanced)

#### **Core Safety Features** (v1.0 — Existing)

##### F-01 — One-Tap SOS Alert
**Description**: A large, always-visible red SOS button on the home screen. When pressed, it captures the user's current GPS coordinates and opens the device SMS app pre-filled with a distress message and Google Maps link to all trusted contacts.

**Acceptance Criteria**:
- SOS button visible on home screen at all times without scrolling
- GPS location retrieved within 2 seconds of button press
- SMS pre-filled with message: `'EMERGENCY — I need help. My location: [Google Maps link]'`
- All trusted contacts receive individual SMS messages
- Alert logged locally with timestamp
- If no contacts saved, show warning modal before proceeding
- **NEW in v2.0**: SOS also triggers medical profile sharing (see F-32)

---

#### **AI & Smart Safety Features (New)**

##### F-20 — Behavioral Anomaly Detection
**Description**: The app learns the user's normal behavior patterns (usual travel times, frequent locations, typical routes) and detects deviations that may indicate danger or system misuse. Examples include:
- Travel at unusual times of day
- Deviation from known routes
- Prolonged stay in unfamiliar locations
- SOS triggers from unexpected places

**Acceptance Criteria**:
- Requires at least 2 weeks of baseline usage data before anomaly detection activates
- Algorithm runs locally on-device; no data sent to servers
- Detections logged locally with confidence scores (0-100)
- User can view learning status in Settings ("Learning your patterns... X% complete")
- User can manually flag a location as "expected travel" to refine patterns
- On anomaly detection, system logs event but does not auto-alert (unless explicitly enabled)

**Privacy Safeguard**:
- All calculations done on-device using local storage
- No identifiable data leaves the phone

---

##### F-21 — Location Pattern Learning
**Description**: The app builds a map of the user's routine locations (home, work, frequent transit hubs, gym, etc.) and tracks how often the user visits each location, at what times, and via which routes. This enables smarter predictions and personalized safety recommendations.

**Acceptance Criteria**:
- Home and work locations identifiable after 3 weeks of usage
- Frequency tracking: "You usually visit this location on Tuesdays at 6 PM"
- Route clustering: most common paths between locations highlighted on map
- User can manually label locations (e.g., "Mom's house," "Gym")
- Data retained locally; users can export or clear history at any time
- UI shows a "Your Places" dashboard with visit frequency and trends

---

##### F-22 — Risk Score & Proactive Alerts
**Description**: Based on learned patterns and real-time context, SafeRoute calculates a dynamic risk score (0-100) and proactively notifies the user if the score spikes. Triggers include:
- Travel to a location at an unusual time
- SOS trigger from a location far from normal routes
- Extended duration in a high-risk area (heatmap-based)
- Sudden acceleration or unusual GPS drift (potential phone theft or hijacking)

**Acceptance Criteria**:
- Risk score visible on home screen (color-coded: green 0-30, yellow 30-60, red 60-100)
- Score updates every 30 seconds during active journey
- Proactive notification: "⚠️ You're traveling to an unfamiliar area. Share location with [Contact 1]?"
- User can snooze or dismiss notifications
- Alert history retained with risk scores
- Setting to enable/disable proactive alerts (default: enabled)

---

##### F-23 — Unusual Activity Detection (Time/Place)
**Description**: The app flags when user behavior deviates significantly from learned norms in ways that may correlate with danger. Example: "You rarely travel after 11 PM; are you safe?" or "This is not your usual route home; confirm safe arrival?"

**Acceptance Criteria**:
- Triggers only after 4+ weeks of baseline data
- Confidence threshold: only alerts if deviation is >2 standard deviations from norm
- User can confirm safe travel with a single tap, or trigger full SOS
- False positive rate target: <5%

---

##### F-24 — Threat Confidence Scoring
**Description**: Each anomaly is scored with a confidence level indicating the likelihood that it represents a genuine safety concern (vs. a routine deviation or system error).

**Acceptance Criteria**:
- Confidence scores: 0-100, displayed as a percentage in logs
- Factors: location frequency, time deviation, route deviation, historical incident density
- User can view reasoning: "High confidence (87%) because this location has 3 reported incidents"
- Scores shared (anonymously) with community heatmap to improve collective safety

---

##### F-25 — Predictive Risk Notifications
**Description**: Using historical incident reports (from community heatmap) and user behavior patterns, the app predicts times/locations where risk is elevated and proactively suggests alternatives or reminds the user to activate journey mode.

Example: "Incidents reported on this route at 9–11 PM. Journey mode recommended."

**Acceptance Criteria**:
- Predictions generated on-device using local heatmap data and patterns
- Appears as a gentle reminder, not a mandate
- User can dismiss or act on suggestions
- Accuracy target: 60%+ precision for high-confidence predictions

---

#### **Health & Wellness Features (New)**

##### F-30 — Emergency Medical Profile
**Description**: A lightweight, offline medical profile stored locally on the device containing critical health information that emergency responders and emergency contacts should know. Includes:
- Name and date of birth
- Blood type
- Allergies (critical, moderate, mild)
- Medications currently taking
- Pre-existing medical conditions
- ICE (In Case of Emergency) contact
- Hospital preference (if any)

**Acceptance Criteria**:
- Profile setup in under 60 seconds during onboarding (Phase 1)
- All fields optional (users can skip non-critical fields)
- Data stored locally on device only
- Accessible from home screen in Settings → "Medical Profile"
- Profile can be updated at any time
- User consent required before any data sharing
- No automatic upload or sharing without user action

---

##### F-31 — Medical History & Allergies
**Description**: Extended medical profile for Phase 2, allowing users to document:
- Recent surgeries or treatments
- Chronic conditions (diabetes, hypertension, asthma, etc.)
- Previous adverse reactions to medications
- Pregnancy status (if relevant)
- Mobility limitations or accessibility needs
- Psychiatric conditions (optional, for context during emergencies)

**Acceptance Criteria**:
- Profile updatable but archived (historical records retained for reference)
- User can mark fields as "Do Not Share" to withhold from emergency contacts
- Data stored only locally

---

##### F-32 — Emergency Contact Medical Info Sharing
**Description**: When an SOS alert is triggered, the user's medical profile can be automatically shared (with their consent) to:
- Emergency contacts (via SMS or local notification)
- First responders (e.g., ambulance service, if integrated in future phase)
- Trusted medical providers (future phase)

**Acceptance Criteria**:
- SMS format: "EMERGENCY — [User Name] needs help. Blood type: O+, Allergies: Penicillin. Location: [link]"
- User can customize which fields are shared in settings
- Sharing is opt-in; default is to NOT share unless user enables it
- Recipients can view shared info without additional authentication
- Shared data includes a timestamp and note: "Shared in emergency—treat as urgent"

---

##### F-33 — Vitals Tracking Integration
**Description**: Optional integration with wearable devices (Phase 3) to monitor and share vital signs (heart rate, blood pressure, blood oxygen) during emergencies. Useful for detecting panic, health crises, or distress.

**Acceptance Criteria** (Phase 3):
- Integration with popular fitness trackers (Fitbit, Apple Watch, Garmin)
- Vitals synced every 10 minutes during journey mode or after SOS
- Emergency contacts notified if vitals exceed safe thresholds (e.g., HR >120 BPM)
- User can view vitals history in-app
- All data remains on-device; wearable sync is local or via direct API only

---

##### F-34 — Medication Reminders & Tracking
**Description**: The app reminds users to take medications and logs adherence locally. During emergencies, responders can see recent medication history.

**Acceptance Criteria** (Phase 3):
- User inputs medication name, dosage, frequency, and time
- Local notifications remind user at scheduled times
- User logs adherence with a single tap
- Adherence history retained locally for 90 days
- Included in emergency profile sharing if enabled

---

##### F-35 — Health Emergency Protocol
**Description**: User can define custom actions for health emergencies (e.g., "If my heart rate is >150 BPM for >5 minutes, notify my cardiologist's number").

**Acceptance Criteria** (Phase 3):
- Customizable conditions: HR, location, time-of-day, stress level
- User can define up to 5 custom protocols
- Actions: send SMS to custom contact, trigger SOS, activate journey mode
- All logic runs on-device; no external monitoring required

---

#### **Community & Social Features (New)**

##### F-40 — Buddy System (Buddy Pairing & Status)
**Description**: Users can pair with a "buddy"—a trusted friend or family member who is also using SafeRoute. Buddies can see each other's journey status and receive real-time notifications if the other's journey takes longer than expected.

**Acceptance Criteria**:
- Buddy pairing via SMS: Send invitation link to friend's phone number
- Friend accepts by opening link and installing/opening app
- Buddies see each other's current location (if journey mode is active) with permission
- Buddy list shows up to 5 buddies on home screen
- Buddies can be added/removed at any time
- User can choose visibility: "Always show location," "Show only during journey," "Hide location"
- All buddy data stored locally; no central server required

---

##### F-41 — Buddy Check-in Alerts
**Description**: When a buddy's journey exceeds the expected time, the other buddy receives a notification asking if they want to check in or escalate the alert.

**Acceptance Criteria**:
- Notification: "[Buddy Name] hasn't arrived yet. Check in?"
- Options: "Confirm safe arrival," "Send SOS check message," "Contact her now"
- If no response in 10 minutes, buddy receives reminder
- Buddy can view journey start, destination, ETA, and last known location
- Alert history saved locally

---

##### F-42 — Incident Reporting (Anonymous)
**Description**: Users can report safety incidents (harassment, suspicious activity, attempted assault, theft, etc.) anonymously to help the community. Reports are tagged with:
- Incident type (catcalling, eve-teasing, stalking, assault, theft, others)
- Location (exact or approximate)
- Time
- Description (optional, free text)
- Witness count
- Outcome (reported to police, resolved by bystanders, ongoing, etc.)

**Acceptance Criteria**:
- Reports stored locally and aggregated (anonymously) to build community heatmap
- User identity NOT linked to report
- Location accuracy: user can choose "Exact," "Approximate (±100m)," or "Area (±1km)"
- Optional photo/video upload (Phase 3; initially text-only)
- User can choose to notify their trusted contacts after reporting
- Report status: "Pending," "Verified," "False Alarm" (set by community voting, Phase 3)
- Reporting does NOT automatically trigger SOS; user must explicitly SOS

---

##### F-43 — Community Safety Heatmap
**Description**: An aggregated, anonymized map showing incident density by location and time. Users can view:
- Hot spots: locations with frequent reported incidents
- Time patterns: "This area is high-risk after 10 PM"
- Incident types: "Mostly eve-teasing in this sector"
- Safe zones: areas with low incident density or high police presence

**Acceptance Criteria**:
- Map displays as heat layer overlay on user's map
- Color gradient: green (safe) to red (high-risk)
- Data aggregated from all reports, anonymized
- Heatmap updates daily (no real-time updates to preserve privacy)
- User can toggle heatmap on/off
- Tapping on a location shows incident summary: "12 reports in the past 30 days"
- Heatmap data available offline (cached locally)

---

##### F-44 — Incident Trend Analysis
**Description**: The app identifies patterns in community-reported incidents to surface actionable insights. Examples:
- "Reports on Route 5 increased 40% in the last 2 weeks"
- "Most incidents occur on this route 8–10 PM; peak day: Friday"
- "This area reported 3 incidents on similar times; pattern detected"

**Acceptance Criteria**:
- Trends calculated on-device using cached heatmap data
- Trends displayed as alerts: "⚠️ Activity pattern detected in your area"
- User can view trend graphs (time series, incident type distribution)
- Sharing insights with safety organizations: opt-in, completely anonymized

---

##### F-45 — Community Alert Propagation
**Description**: When a verified critical incident is reported (e.g., active harassment or assault in progress), the app notifies users in the vicinity to take precautions. Notifications are geofence-based and time-sensitive.

**Acceptance Criteria**:
- Alert: "⚠️ Active incident 500m away. Stay alert. [Dismiss]"
- Only triggered for verified reports (Phase 3 feature)
- No personal user data is shared; only location-based broadcast
- User can provide manual confirmation: "I saw this; adding my report"
- Alert expires after 24 hours or when incident is marked resolved

---

##### F-46 — Verified Incident Badges
**Description**: In Phase 3, the community can verify incident reports by voting (thumbs up/down) or corroborating with their own sightings. Reports with sufficient community verification earn a "Verified" badge.

**Acceptance Criteria**:
- Vote-based system: users can vote "Verified," "Unverified," or "False Alarm"
- Badge appears on heatmap: ✓ Verified (3+ votes) vs. ? Unverified (1–2 votes)
- Reporter anonymity maintained even with votes
- False alarms are flagged but not removed (context preserved)
- Voting algorithm: simple majority after 5+ votes, or weighted by voter reputation (Phase 3+)

---

#### **Accessibility & Multi-Language** (Existing + Enhanced)

##### F-14 — Multi-Language UI (Phase 2 Expansion)
- Phase 1: English
- Phase 2: Hindi, Tamil, Telugu, Kannada
- Phase 3+: Bengali, Marathi, Gujarati

---

## 6. UX & Accessibility Requirements (Enhanced)

### 6.1 Usability Principles
- SOS action must never require more than 2 taps from any screen
- No account creation or login—app works immediately on first open
- All primary actions must be reachable with one thumb on a 6-inch screen
- Error messages must be in plain language, never technical codes
- Support for Android font size accessibility (text must not clip at 150% scale)
- **NEW**: AI-driven features must be explainable; users can always understand "why" an alert was triggered
- **NEW**: Medical profile data must be HIPAA-adjacent (as applicable in India)
- **NEW**: Community features must not require opt-in to core safety features

### 6.2 Navigation Structure (Enhanced)
The app uses a 5-tab bottom navigation:

| Tab | Purpose | Key Actions |
|-----|---------|-------------|
| **Home** | Map + SOS button + journey status | Tap SOS, start journey, view risk score |
| **Contacts** | Add/edit/delete trusted contacts; manage buddies | Add contact, import, manage buddy pairing |
| **Activity** | Alert history, check-in log, incident reports | View past alerts, report incident, verify incidents |
| **Health** | Medical profile, vitals (if wearable synced), medication log | Update medical info, view history, log vitals |
| **Settings** | Permissions, language, shake sensitivity, audio, app reset, anomaly detection tuning | Adjust alerts, tune AI sensitivity, manage privacy |

### 6.3 Onboarding Flow (Enhanced)
- **Screen 1**: Purpose + consent (plain language, no legal jargon)
- **Screen 2**: Location permission request with clear explanation
- **Screen 3**: Add first trusted contact (mandatory—cannot skip)
- **Screen 4**: Quick tutorial—4 animated cards showing SOS, Shake, Journey, Buddy System
- **Screen 5**: Emergency Medical Profile (basic: name, blood type, allergies)
- **Screen 6**: Opt-in to community features (incident reporting, heatmap viewing)
- **Total onboarding**: under 2 minutes for a new user

### 6.4 Offline Behavior (Enhanced)
- All core features (SOS SMS, shake detection, check-in) work without internet
- Map falls back to last cached tile if offline
- A subtle banner indicates offline status—no modal interruptions
- Location continues to track via GPS (not Wi-Fi/network) when offline
- **NEW**: AI anomaly detection works offline using locally-learned patterns
- **NEW**: Heatmap displays last-cached community data with update timestamp
- **NEW**: Incident reporting queued locally and synced when online (future phase)

---

## 7. Technical Requirements (Enhanced)

### 7.1 Technology Stack (Updated)
| Component | Technology | Notes |
|-----------|-----------|-------|
| Framework | React Native with Expo SDK 50+ | Core platform |
| Navigation | React Navigation v6 (Bottom Tabs + Stack) | 5-tab structure |
| Maps | React Native Maps (Google Maps SDK) | Location visualization |
| Local Storage | AsyncStorage | Contacts, settings, logs, medical profile, heatmap cache |
| Location | expo-location | Foreground + background tasks |
| Sensors | expo-sensors | Accelerometer for shake detection |
| Notifications | expo-notifications | Local, no push server required |
| SMS | expo-linking | Opens native SMS app |
| Background Tasks | expo-task-manager | For journey mode, location tracking, anomaly detection |
| AI/ML (On-Device) | TensorFlow Lite (Phase 2) / Custom algorithms (Phase 1) | Behavior analysis, pattern learning, anomaly detection |
| Data Encryption | AsyncStorage + OS-level encryption | For sensitive data (contacts, medical info) |
| Minimum Android | Android 8.0 (API 26) | Baseline compatibility |
| Minimum iOS | iOS 13.0 | Baseline compatibility |

### 7.2 Permissions Required (Enhanced)

| Permission | Purpose | When Requested |
|-----------|---------|-----------------|
| ACCESS_FINE_LOCATION | GPS location for SOS and map | First app open |
| BACKGROUND_LOCATION | Journey mode, shake SOS with locked screen, anomaly detection | When enabling journey mode or AI features |
| SEND_SMS | Send emergency alert messages | On first SOS trigger |
| READ_CONTACTS | Import contacts from phone book (optional) | When user taps 'Import from contacts' |
| READ_PHONE_STATE | Detect incoming calls for fake call feature | First app open (optional) |
| BODY_SENSORS | Access vitals from wearables (Phase 3) | When wearable sync is enabled |
| ACTIVITY_RECOGNITION | Detect user movement patterns (Phase 2) | When anomaly detection is enabled |

### 7.3 Performance Requirements (Enhanced)

| Metric | Target (Phase 1) | Target (Phase 2) |
|--------|------------------|------------------|
| App launch to home screen | <3s on mid-range Android | <2.5s |
| SOS location capture | <2s from button press | <1.5s |
| SMS pre-fill | <1s after location capture | <0.8s |
| Background location update interval | Every 30s during journey mode | Every 20s |
| AI anomaly detection latency | <2s per location check | <1s |
| Heatmap rendering | <1s for map with overlay | <0.8s |
| App size | <50MB installed | <60MB (with ML models) |
| Battery usage in background | <3% per hour during journey mode | <2.5% per hour |
| Memory usage | <80MB average | <100MB (with AI) |

### 7.4 Data Structure & Local Storage Schema (New)

#### Core Storage Tables (AsyncStorage):
```
{
  "user:profile": {
    "userId": "<random_uuid>",  // Device-local only
    "onboardingCompleted": true,
    "createdAt": "2026-05-15T10:30:00Z"
  },
  
  "user:medical": {
    "name": "Priya Sharma",
    "dob": "1999-03-20",
    "bloodType": "O+",
    "allergies": ["Penicillin", "Shellfish"],
    "medications": [
      { "name": "Aspirin", "dosage": "100mg", "frequency": "daily" }
    ],
    "medicalConditions": ["Hypertension"],
    "emergencyContact": { "name": "Mom", "phone": "+91..." },
    "sharingEnabled": false
  },
  
  "contacts:trusted": [
    {
      "id": "<uuid>",
      "name": "Mom",
      "phone": "+91...",
      "relationship": "Mother",
      "isPrimary": true,
      "alertLevel": "full"  // full, location-only, check-in-only
    }
  ],
  
  "contacts:buddies": [
    {
      "id": "<uuid>",
      "name": "Meera",
      "phone": "+91...",
      "pairingDate": "2026-05-10T12:00:00Z",
      "visibilityLevel": "during-journey"  // always, during-journey, hidden
    }
  ],
  
  "ai:patterns": {
    "frequentLocations": [
      {
        "name": "Home",
        "coords": { "lat": 12.9352, "lng": 77.6245 },
        "radius": 100,
        "visitCount": 42,
        "avgVisitTime": "22:30",
        "variance": 45  // in minutes
      },
      {
        "name": "Work",
        "coords": { "lat": 12.9689, "lng": 77.5904 },
        "visitCount": 45,
        "avgVisitTime": "09:15"
      }
    ],
    "commonRoutes": [
      {
        "from": "Home",
        "to": "Work",
        "frequency": 22,
        "avgTime": 35,  // minutes
        "timeVariance": 12
      }
    ],
    "learningProgress": 68,  // percentage
    "baselineCompleted": true,
    "lastUpdateTime": "2026-05-15T18:45:00Z"
  },
  
  "ai:risk": {
    "currentRiskScore": 25,
    "lastUpdate": "2026-05-15T18:50:00Z",
    "factors": {
      "timeOfDay": 5,  // 0-100 contribution
      "location": 8,
      "route": 3,
      "historicalIncidents": 9
    }
  },
  
  "activity:sos": [
    {
      "id": "<uuid>",
      "timestamp": "2026-05-15T20:15:00Z",
      "location": { "lat": 12.9352, "lng": 77.6245 },
      "contactsNotified": ["Mom", "Sister"],
      "cancelledBefore": false,
      "medicalInfoShared": false
    }
  ],
  
  "activity:journeys": [
    {
      "id": "<uuid>",
      "startTime": "2026-05-15T17:30:00Z",
      "destination": "Office",
      "eta": "2026-05-15T18:15:00Z",
      "actualArrival": "2026-05-15T18:12:00Z",
      "route": [{ "lat": 12.9352, "lng": 77.6245 }, ...],
      "status": "completed"
    }
  ],
  
  "community:reports": [
    {
      "id": "<uuid>",
      "reporterToken": "<hashed>",  // Anonymous but deduplicatable
      "timestamp": "2026-05-15T19:30:00Z",
      "location": { "lat": 12.9352, "lng": 77.6245, "accuracy": 50 },
      "incidentType": "eve-teasing",
      "description": "Verbal harassment at bus stop",
      "verified": false,
      "verificationVotes": 2,
      "falseFlagVotes": 0
    }
  ],
  
  "settings": {
    "language": "en",
    "darkMode": true,
    "shakeEnabled": true,
    "shakeSensitivity": 0.8,
    "audioEnabled": true,
    "anomalyDetectionEnabled": true,
    "anomalyAlertLevel": "high",  // low, medium, high
    "communityFeaturesOptIn": true,
    "medicalSharingOptIn": false
  },
  
  "cache:heatmap": {
    "generatedAt": "2026-05-15T00:00:00Z",
    "expiresAt": "2026-05-16T00:00:00Z",
    "tiles": [
      {
        "location": { "lat": 12.93, "lng": 77.62 },
        "riskLevel": 0.6,  // 0-1 (normalized)
        "incidentCount": 12,
        "types": { "eve-teasing": 8, "theft": 4 }
      }
    ]
  }
}
```

---

## 8. Privacy & Security (Enhanced)

### 8.1 Privacy Principles (Updated)
- **No user account required**—anonymous by default
- **All personal data** (contacts, location history, settings, medical info) stored locally on device only
- **No analytics SDK**, no crash reporting that sends data off-device in v1.0–v2.0
- **Location accessed on-demand**—not continuously polled unless journey mode is active
- **SMS content visible to recipients**—users informed of this clearly
- **Medical data never shared without explicit consent** for each sharing instance
- **Community data fully anonymized**—no linkage between reporter identity and report
- **User can export or delete all data** at any time (Settings → "Export Data" or "Factory Reset")

### 8.2 Data Stored Locally
- Trusted contact names and phone numbers (AsyncStorage, encrypted at OS level)
- SOS alert log: timestamp, coordinates, contacts notified
- App preferences: language, shake sensitivity, audio settings
- Journey mode history: origin, destination, ETA, outcome
- **Medical profile**: name, age, blood type, allergies, conditions, medications
- **AI learned patterns**: frequent locations, routes, behavioral baselines
- **Risk scores and anomaly logs**: local computation only
- **Community reports**: submitted locally, anonymized reporter token only
- **Heatmap cache**: aggregated, anonymized incident density map

### 8.3 Data NOT Collected
- No user identity (name, email, phone number of app user)—app user phone number never stored
- No location history uploaded to servers
- No device identifiers transmitted
- No third-party advertising SDKs
- No demographic profiling
- No usage analytics sent off-device
- **NEW**: No medical data stored on any server
- **NEW**: No incident reports linked to user identity
- **NEW**: No buddy relationships exposed to third parties

### 8.4 Data Security Measures
- **Local Encryption**: Critical data (medical profile, contacts) encrypted using OS-level encryption
- **No Network Transmission**: All core functionality works offline
- **SMS Security**: SMS is the only network transmission; recipients identified by phone number
- **Permission Minimalism**: Request only necessary permissions, clearly explain why
- **User Control**: Users can disable any feature that requires permissions
- **Device Factory Reset**: All data wiped on app uninstall or factory reset

### 8.5 Regulatory Compliance
- **India**: Complies with emerging Women Safety guidelines and data protection norms
- **GDPR** (if applicable): No cloud storage = no data subject to GDPR (app data stored locally)
- **Future Phases**: Preparation for BharatStack, Ayushman Bharat, and other govt. health initiatives

---

## 9. Release Phases & Milestones (Enhanced)

### Phase 1 — MVP (June–July 2026)
| Category | Features | Success Metric |
|----------|----------|-----------------|
| **Core Safety** | SOS, shake, countdown, fake call, contacts, map | SOS fires in <3s |
| **Health** | Emergency medical profile (basic) | Profile setup in <60s |
| **Community** | Report incident (local storage, no sync) | 100+ local reports stored |
| **AI/Smart** | — | — |

### Phase 2 — Core+ (Aug–Sep 2026)
| Category | Features | Success Metric |
|----------|----------|-----------------|
| **Core Safety** | Journey mode, check-ins, geofencing, route history | Day-7 retention 40% |
| **Health** | Medical history, emergency contact sharing | 50% of users have health profile set |
| **Community** | Buddy system, incident reporting (with sync), heatmap (v1), community alerts | 500+ community reports aggregated |
| **AI/Smart** | Behavioral anomaly detection, location pattern learning, risk scoring | 70%+ baseline completion rate |
| **Multi-Language** | Hindi, Tamil, Telugu, Kannada UIs | 1,000 users in regional languages |

### Phase 3 — Advanced (Oct–Dec 2026)
| Category | Features | Success Metric |
|----------|----------|-----------------|
| **Core Safety** | Voice SOS, offline map tiles, advanced routing | Sustained 5,000+ active users |
| **Health** | Vitals integration, medication reminders, custom health protocols | 30% of users synced wearables |
| **Community** | Verified incident badges, trend analysis, incident propagation, NGO integrations | 50,000+ verified reports, 100+ safety orgs using heatmap |
| **AI/Smart** | Predictive risk notifications, threat confidence scoring, unusual activity detection | 80% precision on threat predictions |

### Phase 4 — Emergency Services (Jan–Mar 2027)
| Category | Features |
|----------|----------|
| **Integration** | Police integration (112), ambulance routing, first responder data sharing |
| **Advanced Health** | Hospital preference integration, doctor alert protocol |
| **NGO Tools** | Advocacy dashboard, data export for policy makers |

---

## 10. Success Metrics (Enhanced)

### 10.1 Core KPIs

| Metric | Phase 1 Target | Phase 2 Target | Phase 3 Target |
|--------|----------------|----------------|----------------|
| **Time to SOS** (button → SMS sent) | <3s | <2s | <1.5s |
| **Onboarding completion rate** | >80% | >85% | >90% |
| **Contacts added per user** (avg) | ≥2 | ≥3 | ≥4 |
| **Medical profile completion** | >70% | >75% | >80% |
| **App crash rate** | <1% | <0.5% | <0.3% |
| **Day-7 retention rate** | >15% | >40% | >50% |
| **Day-30 retention rate** | >8% | >25% | >35% |
| **Day-90 retention rate** | — | >15% | >25% |

### 10.2 AI & Smart Safety KPIs

| Metric | Phase 2 Target | Phase 3 Target |
|--------|----------------|----------------|
| **Anomaly detection baseline completion** | 70%+ | 85%+ |
| **False positive rate (anomalies)** | <10% | <5% |
| **Precision of risk scoring** | 65%+ | 80%+ |
| **Predictive alert accuracy** | — | 60%+ |
| **User adoption of AI features** | 40%+ | 70%+ |

### 10.3 Health & Wellness KPIs

| Metric | Phase 1 Target | Phase 2 Target | Phase 3 Target |
|--------|----------------|----------------|----------------|
| **Medical profile completion** | >70% | >75% | >80% |
| **Emergency contacts with medical info** | — | 50%+ | 70%+ |
| **Wearable integration adoption** | — | — | 20%+ |
| **Medication adherence tracking adoption** | — | — | 15%+ |

### 10.4 Community & Social KPIs

| Metric | Phase 1 Target | Phase 2 Target | Phase 3 Target |
|--------|----------------|----------------|----------------|
| **Community reports submitted** | — | 500+ | 50,000+ |
| **Heatmap coverage** (geographic) | — | 30% of major cities | 80% of major cities |
| **Verified incident rate** | — | — | 60%+ |
| **Buddy system adoption** | — | 25%+ | 50%+ |
| **NGO partnerships** | — | 5+ | 50%+ |

---

## 11. Risks & Mitigations (Enhanced)

| Risk | Severity | Mitigation |
|------|----------|-----------|
| GPS unavailable indoors | Medium | Fall back to last known location; show accuracy radius in SMS |
| Background location permission denied on Android 12+ | High | Guide user to settings; foreground-only mode as fallback for shake SOS |
| Accidental SOS triggers causing alert fatigue | Medium | 5-second countdown with cancel; shake sensitivity control in settings |
| App killed by OS in battery-save mode | High | Use expo-task-manager with wakelock; guide user to disable battery optimization |
| **Privacy breach: medical data exposure** | Critical | Encrypt locally; no cloud storage; user full control over sharing; clear consent flows |
| **Community heatmap misuse: false reports** | High | Implement report verification (Phase 3); false alarm penalties; moderation guidelines |
| **Buddy system abuse: stalking** | High | Buddy pairing reversible at any time; visibility controls granular; no persistent background tracking |
| **AI bias: Anomaly detection over-alerts** | Medium | Configurable sensitivity levels; transparent alerts showing reasoning; continuous feedback loop |
| **Regulatory: Police cooperation** | High | Deferred to Phase 4; interim: clear UI disclaimers about limitations |
| **Network dependency (SMS fails)** | Medium | Provide in-app call & alert alternatives; educate users on carrier coverage |
| **User churn: Perceived false alarms** | High | Transparency in risk scoring; community verification of incidents; user education |

---

## 12. Open Questions & Decisions

### Scope Decisions
1. **Medical Data Sharing**: Should medical profiles auto-share with emergency services if integrated (Phase 4), or remain user-controlled?
   - **Current Answer**: Remain user-controlled; explicit opt-in required for any sharing.

2. **Community Heatmap Accuracy**: What's the minimum report threshold before a location appears on heatmap (e.g., 3+ reports)?
   - **Current Answer**: 3+ verified reports (Phase 3); lower threshold in initial rollout to seed data.

3. **Buddy System Visibility**: Should buddy visibility be reciprocal (both buddies see each other) or unidirectional (one requests, the other grants)?
   - **Current Answer**: Reciprocal with opt-out; clear privacy controls for each buddy.

4. **Wearable Integration**: Should vitals sync happen locally (Bluetooth) or via cloud (Phase 3+)?
   - **Current Answer**: Local Bluetooth sync only; no cloud storage of health data.

5. **NGO Distribution**: Should NGOs have admin/analytics dashboard, or just recommend the app?
   - **Current Answer**: Phase 3: Read-only anonymized dashboard for verified NGOs.

6. **Language Strategy**: Should we crowdsource translations, or hire professional localization?
   - **Current Answer**: Phase 1: Professional; Phase 2: Community review for refinement.

7. **Incident Moderation**: Who moderates community reports for false alarms—users, NGOs, AI, or combination?
   - **Current Answer**: Phase 3: Community voting + AI flagging; escalation to NGO partners if needed.

---

## 13. Appendix

### 13.1 Glossary
- **SOS**: Signal of Distress; emergency alert triggered by user
- **Buddy**: A trusted friend using SafeRoute; can receive check-in notifications
- **Heatmap**: Aggregated, anonymized map of reported incidents
- **Anomaly**: Deviation from learned behavioral patterns; flagged for user awareness
- **Risk Score**: Real-time assessment (0-100) of current safety risk
- **Verified Incident**: Community-confirmed report with multiple corroborating reports
- **ICE Contact**: In Case of Emergency contact; primary recipient of alerts
- **Geofence**: Virtual boundary around a location; triggers on entry/exit
- **Journey Mode**: Active trip tracking with ETA alerts and auto-escalation

### 13.2 Related Resources
- NCRB 2023 Crime Report — https://ncrb.gov.in
- React Native Expo Docs — https://docs.expo.dev
- Google Maps Platform — https://developers.google.com/maps
- expo-location Background Location Guide — https://docs.expo.dev/versions/latest/sdk/location
- Women Safety Resources — https://www.wcd.nic.in (Ministry of Women & Child Development, India)

### 13.3 Document History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | May 2026 | SafeRoute Team | Initial draft |
| 2.0 | May 2026 | SafeRoute Team (Enhanced) | Added AI & Smart Safety, Health & Wellness, Community & Social features; refined tech stack; added risk mitigations; expanded success metrics |

---

## 14. Feature Examples & User Stories (New Section)

### User Story 1: Priya (Urban Professional)
**Scenario**: Late-night cab ride home
- **Onboard**: Adds mom and sister as trusted contacts; enables medical profile (blood type O+)
- **Journey**: Activates journey mode from office to home (ETA 45 min)
- **Buddy Check**: Sister (also on SafeRoute) receives "Priya is on her way home, ETA 10:35 PM"
- **Anomaly Alert**: App detects route deviation—alerts Priya: "You're off your usual route. Safe?"
- **Heatmap Check**: Checks community heatmap; sees yellow zone on her usual route (2 incidents in past week); chooses alternate route
- **Safe Arrival**: Confirms arrival 2 minutes after ETA; journey logged

### User Story 2: Meera (College Student)
**Scenario**: Late-night library study session
- **Shake SOS**: Walking to bus stop at 11 PM; phone in bag; detects aggressive honking + verbal harassment
- **SOS Trigger**: Shakes phone 3 times; SOS countdown starts
- **Alert**: Does NOT cancel; emergency SMS sent to Mom and Best Friend with location
- **Medical Info**: Mom receives: "EMERGENCY — Meera needs help. Blood type: B+, No allergies. Location: [map]"
- **Community Report**: After safe arrival, Meera optionally reports the incident: "Verbal harassment at bus stop, 11:05 PM"
- **Report Aggregation**: Report encrypted, anonymized, added to heatmap

### User Story 3: Lakshmi (Working Mother)
**Scenario**: Returning home from school on two-wheeler
- **Baseline Learning**: After 2 weeks, app learns Lakshmi's routine: leaves school at 3:15 PM, arrives home 3:50 PM
- **Risk Baseline**: App identifies "Home → School → Home" as her main pattern; low-risk times and routes
- **Unusual Trigger**: One day, Lakshmi is delayed (traffic); 20 min late by ETA
- **Proactive Alert**: App notifies husband: "Lakshmi's arrival delayed by 20 min. Last location: [map]"
- **Health Context**: If accident occurs later, her medical profile (hypertension, on Lisinopril) is available to first responders

---

**End of Enhanced PRD Document**

---

## Summary

I've significantly enhanced your SafeRoute PRD with comprehensive additions across three key areas:

**1. AI & Smart Safety (6 features)**
- Behavioral anomaly detection, pattern learning, risk scoring, and predictive alerts—all running on-device for privacy
- Real-time risk scores and proactive notifications when deviations are detected

**2. Health & Wellness (6 features)**
- Emergency medical profiles capturing blood type, allergies, medications, and conditions
- Automatic medical data sharing with emergency contacts during SOS events
- Future integration with wearables and medication tracking

**3. Community & Social (7 features)**
- Buddy system for peer safety check-ins and journey accountability
- Anonymous incident reporting with community verification and heatmaps
- Crowdsourced safety intelligence showing hotspots, time patterns, and trends

The document also includes:
- **Expanded tech stack** with on-device ML considerations
- **Detailed data schema** showing how all information is stored locally
- **Enhanced risk mitigations** addressing privacy, false reports, and regulatory concerns
- **Comprehensive success metrics** across safety, AI, health, and community categories
- **Real user stories** demonstrating how each feature integrates into daily workflows

You now have a much richer, more defensible PRD that covers safety, AI-driven intelligence, user health context, and community empowerment—ideal for stakeholder buy-in and developer onboarding.
