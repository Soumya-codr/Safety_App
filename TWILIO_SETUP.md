# Twilio SMS Integration Guide - SafeRoute

## क्या है Twilio? (What is Twilio?)

Twilio एक cloud platform है जो **real SMS भेजता है** phone numbers को।

**Without Twilio:** Messages सिर्फ database में store होते हैं
**With Twilio:** Real SMS भेज जाता है emergency contacts के phones पर

---

## कैसे काम करता है (How It Works)

```
User Presses SOS
    ↓
App gets emergency contact's phone number
    ↓
App calls Twilio API
    ↓
Twilio sends SMS via telecom networks
    ↓
Real message arrives on contact's phone!
```

**Example:**
```
Mom's Phone (हवा से SMS आता है):
─────────────────────────────────────
EMERGENCY! Your son needs help!
Location: https://maps.google.com/?q=28.7041,77.1025
───────────────────────────────────────
[May 6, 4:50 PM]
```

---

## Setup करने के steps (How to Setup)

### Step 1: Twilio Account बनाओ (Create Account)

1. **जाओ:** https://www.twilio.com/console
2. **Sign up करो** (या login करो अगर account है)
3. **Email verify करो**
4. **Phone verify करो**
5. **Welcome to Twilio!**

### Step 2: Twilio से Keys लो (Get Credentials)

Dashboard में जाने के बाद:

```
1. Left sidebar में "Account" खोलो
2. "API Keys & Tokens" पर click करो
3. तीन चीजें दिखेंगी:
   
   a) Account SID: "ACxxxxxxxxxxxxxx" (लंबा code)
   b) Auth Token: "xxxxxxxxxxxxxx" (secret key)
```

### Step 3: Twilio Phone Number खरीदो (Get SMS Number)

```
1. Sidebar में "Phone Numbers" खोलो
2. "Buy a Number" पर click करो
3. Country select करो (India - +91)
4. SMS capability चुनो
5. Number select करो
6. खरीद लो (free trial है)

Example: +1 415-555-0123
(यही number से SMS आएगा)
```

### Step 4: Environment Variables Add करो (Add to .env.local)

अपना `.env.local` file खोलो और add करो:

```env
# Twilio SMS Configuration
TWILIO_ACCOUNT_SID=AC1234567890abcdef1234567890abcd
TWILIO_AUTH_TOKEN=your_auth_token_here_1234567890
TWILIO_PHONE_NUMBER=+1415555123
```

**कहाँ से copy करें:**
- Account SID → Twilio Dashboard से
- Auth Token → Twilio Dashboard से  
- Phone Number → Twilio से खरीदा हुआ

### Step 5: Restart Dev Server

```bash
# Terminal में:
pnpm dev

# या अगर running है तो:
# Ctrl+C दबा के बंद करो
# फिर pnpm dev फिर से चला
```

---

## अब कैसे काम करेगा (How It Works Now)

### जब तुम SOS दबाओ:

```
Step 1: तुम SOS button दबाते हो
   ↓
Step 2: तुम्हारा location capture होता है
   ↓
Step 3: Emergency contacts fetch होते हैं
   DB से: Mom (+91 98765 43210), Sister (+91 87654 32109)
   ↓
Step 4: Notification records बनते हैं
   {
     recipient_phone: "+91 98765 43210",
     status: "pending"
   }
   ↓
Step 5: App calls Twilio API
   "Send SMS to +91 98765 43210"
   ↓
Step 6: Twilio भेजता है SMS
   ✅ Mom के phone पर message आता है
   ✅ Sister के phone पर message आता है
   ✓ Status update होती है "sent" में
   ↓
Step 7: तुम्हें alert दिखता है
   "✅ Emergency contacts notified: 2"
   "✅ SMS sent successfully!"
```

---

## SMS का Message कैसा होगा (SMS Format)

जब emergency contact को SMS आएगा:

```
🚨 EMERGENCY ALERT 🚨

user@example.com needs immediate help!

Location: https://maps.google.com/?q=28.7041,77.1025

Threat: emergency

Action: 1) Call 911, 2) Go to location, 3) Alert police
```

---

## Database में क्या होगा (Database Status)

Supabase में `sos_notifications` table में:

```
BEFORE:
{
  id: "abc-123",
  recipient_phone: "+91 98765 43210",
  status: "pending",      ← PENDING था
  sent_at: null
}

AFTER (Twilio भेजने के बाद):
{
  id: "abc-123",
  recipient_phone: "+91 98765 43210",
  status: "sent",         ✅ SENT हो गया
  sent_at: "2026-05-06 16:50:00",
  twilio_sid: "SM1234567890abcdef1234567890abcd"  ← Twilio की ID
}
```

---

## अभी Testing करो (Test It Now)

### Option 1: Real Twilio (सच में SMS भेजेगा)

```
1. Twilio account बना लो
2. Keys setup कर दो .env.local में
3. Dev server restart करो
4. App में emergency contact add करो (अपना phone number)
5. SOS दबाओ
6. तुम्हारे phone पर SMS आएगा! 📱
```

### Option 2: Test Mode (Twilio बिना)

अभी code काम कर रहा है दोनों ways में:

```
✅ Twilio configured → Real SMS भेजेगा
❌ Twilio नहीं है → "TEST MODE" में काम करेगा
   (Console में log करेगा, actual SMS नहीं)
```

---

## Troubleshooting (अगर Problem हो)

### Problem 1: "Unauthorized Twillio Account"

**कारण:** Account SID या Auth Token गलत है

**Fix:**
```
1. Twilio Dashboard खोलो
2. Account SID & Auth Token copy करो फिर से
3. .env.local में सही paste करो
4. Dev server restart करो
```

### Problem 2: "Twilio credentials not configured"

**कारण:** .env.local में variables नहीं हैं

**Fix:**
```
1. .env.local खोलो
2. Add करो:
   TWILIO_ACCOUNT_SID=AC1234...
   TWILIO_AUTH_TOKEN=xxxx...
   TWILIO_PHONE_NUMBER=+1415...
3. Dev server restart करो
```

### Problem 3: "Invalid Phone Number"

**कारण:** Emergency contact का phone number गलत format में है

**Fix:**
```
सही format: +91 9876543210 (country code + number)
गलत format: 9876543210 (बिना +91 के)
```

### Problem 4: SMS नहीं मिल रहा

**कारण:** Twilio account trial है (limited messages)

**Fix:**
```
1. Twilio billing check करो
2. Payment add करो
3. या फिर Twilio support से contact करो
```

---

## Console Logs क्या दिखेंगे (Console Output)

जब SOS दबाओ और SMS भेजे:

```
[v0] Sending SMS to +91 98765 43210
[v0] ✅ SMS sent! SID: SMxxxxxxxxxxxxxxxxxxxxxxxx
[v0] SOS Notifications Summary:
  - Sent: 1
  - Failed: 0
```

---

## Live Tracking (SMS को Track करो)

SOS भेजने के बाद:

1. **Home में** → "SOS History" button click करो
2. **Table में latest SOS देखो**
3. **Click to expand करो**
4. **Notification status देख सकते हो:**
   ```
   Mom (+91 98765 43210) - SMS - ✅ SENT
   Sister (+91 87654 32109) - SMS - ✅ SENT
   ```

---

## Advanced (और भी ज्यादा features)

### Firebase Push Notifications (Buddies को alert)

Agar buddies को भी real-time alert चाहिए:

```
1. Firebase project बना लो
2. Firebase config add करो .env.local में
3. Uncomment करो push notification code
4. Restart करो
5. Buddies को real-time alert आएगा!
```

### Twilio WhatsApp (WhatsApp से भेजो)

SMS की जगह WhatsApp से भेजना चाहो:

```
1. Twilio में WhatsApp enable करो
2. phone number को WhatsApp enabled बना
3. Code में 'sms' की जगह 'whatsapp' डालो
4. WhatsApp से message आएगा!
```

---

## Summary

| Feature | Before | After |
|---------|--------|-------|
| Message कहाँ जाता है? | Database में | Phone पर SMS |
| Contact को पता चलता है? | नहीं ❌ | हाँ ✅ |
| Real emergency notification? | नहीं ❌ | हाँ ✅ |
| Message के साथlocation? | Database में देख सकते हो | Direct SMS में |
| Response speed? | N/A | तुरंत (seconds में) |

---

## अगली बार का काम (Next Steps)

1. **Twilio setup करो** (यह guide follow करके)
2. **Real SMS test करो** emergency contact को
3. **Firebase add करो** push notifications के लिए
4. **Production deploy करो** Vercel पर
5. **अपने friends को test करने दो!**

---

## Important Notes

- Twilio paid है (but free trial credits मिलते हैं)
- Per SMS cost: ~$0.0075 per message (India)
- Free trial: $15 credits (200+ SMS भेज सकते हो)
- Production के लिए billing setup करो

---

**Questions?** Check Twilio docs: https://www.twilio.com/docs/sms

Happy SMS-ing! 📱🚀
