# 📅 Calendar Booking Setup Guide

Your portfolio now has a **"Schedule a Call"** button! Here's how to set it up:

---

## ✅ RECOMMENDED: Calendly (100% Free, No Backend Needed)

### Why Calendly?
- ✅ **100% FREE** forever (up to 1 event type)
- ✅ **No backend coding** required
- ✅ **Automatic timezone detection**
- ✅ **Google Calendar integration**
- ✅ **Email reminders** for both parties
- ✅ **Professional booking page**
- ✅ **Most popular** (used by millions)

---

## 🚀 Setup Calendly in 5 Minutes

### Step 1: Create Account (2 minutes)
1. Go to: **https://calendly.com/signup**
2. Sign up with your Gmail: `pallavanand757@gmail.com`
3. Choose **Free Plan** (it's perfect for you!)

### Step 2: Set Your Availability (1 minute)
1. After signup, click **"Availability"**
2. Set your working hours (e.g., Mon-Fri, 10 AM - 6 PM)
3. Choose timezone: IST (India Standard Time)
4. Click **Save**

### Step 3: Create Event Type (1 minute)
1. Go to **"Event Types"**
2. Click **"Create"** or edit the default "30 min meeting"
3. Name it: **"1:1 Career Guidance & Mentoring"**
4. Duration: **30 minutes** (or 60 minutes)
5. Description:
   ```
   Book a 1:1 session for:
   • Career Guidance & Interview Preparation
   • Technical Training Discussion
   • LinkedIn/Resume Review
   • AI/ML Project Consultation
   
   I'll send you the meeting link (Google Meet/Zoom) after booking.
   ```
6. Click **Save**

### Step 4: Connect Google Calendar (30 seconds)
1. Go to **"Integrations"**
2. Click **"Google Calendar"**
3. Connect your Gmail account
4. This will automatically block times when you're busy

### Step 5: Get Your Link (30 seconds)
1. Go to **"Event Types"**
2. Click **"Copy Link"** next to your event
3. Your link will look like:
   ```
   https://calendly.com/pallavanand757/30min
   ```
   or
   ```
   https://calendly.com/pallavanand757/career-guidance
   ```

### Step 6: Update Your Portfolio (1 minute)
1. Open: `src/components/Services.jsx`
2. Find this line:
   ```jsx
   <a href="https://calendly.com/pallavanand757" className="cta-button calendar-btn" target="_blank" rel="noopener noreferrer">
   ```
3. Replace `https://calendly.com/pallavanand757` with YOUR actual Calendly link
4. Save the file
5. Commit and push to GitHub:
   ```bash
   git add src/components/Services.jsx
   git commit -m "Add Calendly booking link"
   git push origin main
   ```

---

## 🎨 Customize Your Calendly Page

### Make it Professional:
1. Go to **Profile Settings**
2. Add your photo
3. Add welcome message:
   ```
   Hi! I'm Pallav Anand, an AI Engineer & Corporate Trainer with 500+ students mentored.
   
   Book a session to discuss your career goals, interview preparation, or technical training needs.
   ```
4. Add your portfolio URL
5. Add your social links

### Questions to Ask Invitees:
1. Click **Event Type** → **Edit**
2. Scroll to **"Questions"**
3. Add these:
   - "What's your current role/experience level?" (Required)
   - "What would you like to discuss?" (Required)
   - "LinkedIn profile URL" (Optional)
   - "Any specific topics?" (Optional)

---

## 📧 Email Notifications

Calendly automatically sends:
- ✅ Confirmation email to the person booking
- ✅ Notification to you when someone books
- ✅ Reminder email 1 day before
- ✅ Reminder email 1 hour before

---

## 🔗 Alternative Options (If You Don't Want Calendly)

### Option 1: Cal.com (Free, Open Source)
- Website: https://cal.com/
- Similar to Calendly
- Free forever
- More customization options
- Self-hostable

### Option 2: Google Calendar Appointment Slots
- Built into Google Calendar
- 100% Free
- Less features than Calendly
- Good if you already use Google Workspace

### Option 3: Email Only (Current Setup)
- Keep the email button
- Remove calendar button
- People email you directly
- You schedule manually

---

## 💡 Pro Tips

### 1. Set Buffer Time
- Go to Availability → **"Buffer Time"**
- Add 15 min before/after meetings
- Gives you prep time

### 2. Limit Daily Bookings
- Prevent burnout
- Set max 3-4 sessions per day

### 3. Add Meeting Location
- **Google Meet** (automatic link)
- **Zoom** (integrate with Calendly)
- **Phone call** option

### 4. Create Multiple Event Types (Upgrade Later)
- Free plan: 1 event type
- Paid plan ($10/month):
  - "15 min Quick Chat" (free)
  - "30 min Career Guidance" ($50)
  - "60 min Technical Training" ($100)
  - Accept payments via Stripe/PayPal

---

## 🎯 What Happens When Someone Books?

1. **They click** "Schedule a Call" on your portfolio
2. **Opens** your Calendly page
3. **They see** your available time slots
4. **They pick** a time that works
5. **They fill** the booking form
6. **Both get** confirmation email
7. **You get** notification
8. **Meeting link** sent automatically
9. **Reminders** sent to both
10. **Meeting happens** at scheduled time!

---

## 📊 Track Your Bookings

Calendly Dashboard shows:
- How many people booked
- Popular time slots
- Cancellations
- No-shows
- Analytics

---

## 🚀 After Setup

Once you add your Calendly link:

1. Test it yourself:
   - Click the button
   - Try booking a test meeting
   - Check the email flow

2. Share everywhere:
   - Add to LinkedIn profile
   - Add to email signature
   - Share in LinkedIn posts
   - Add to resume

3. Your booking link:
   ```
   🗓️ Book a 1:1 session: https://calendly.com/pallavanand757
   ```

---

## ❓ Current Setup in Portfolio

The button link is currently set to:
```
https://calendly.com/pallavanand757
```

**You MUST create your Calendly account and update this link!**

Otherwise, the button will show an error page.

---

## 🆘 If You Need Help

1. Calendly has excellent tutorials: https://help.calendly.com/
2. Setup takes only 5 minutes
3. YouTube has many Calendly setup guides
4. Let me know if you need help!

---

## 💰 Pricing Later (Optional)

When you want to charge for sessions:

1. Upgrade to Calendly Standard ($10/month)
2. Connect Stripe or PayPal
3. Set prices per event type:
   - Free 15-min consultation
   - $50 for 30-min career guidance
   - $100 for 60-min technical training
4. Get paid automatically when someone books!

But start with FREE plan first! 🎉

---

**Current Status:**
- ✅ Button added to portfolio
- ✅ Link placeholder in code
- ⏳ You need to: Create Calendly account
- ⏳ You need to: Get your real link
- ⏳ You need to: Update the code with real link
- ⏳ You need to: Push to GitHub

---

**Total Time to Setup: 5 minutes**
**Cost: $0 (Forever Free)**
**Backend Needed: NO!** ✅

Go create your Calendly account now! 🚀
