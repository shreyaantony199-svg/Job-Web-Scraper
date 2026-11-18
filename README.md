# JOB WEB SCRAPER

A professional, full-stack job aggregation platform for practical public job feeds, built with strict location matching, semantic role intelligence, and end-to-end application lifecycle tracking.

---

## 🌟 Key Features

1. **Authentication Landing Page**:
   - Clean professional branding: **Job Web Scraper**
   - Tagline: *“Find your next opportunity, all in one place.”*
   - Interactive hero preview with live search demo, platform value propositions, and dedicated Sign In / Sign Up CTAs.

2. **Secure Authentication Flow**:
   - **Sign Up**: Full Name, Email, Password, Confirm Password with live password strength indicator and visibility toggles.
   - bcrypt password hashing with salt rounds (never stores plain-text passwords).
   - Strict registration validation (duplicate prevention, matching validation).
   - Compliant flow: On registration, displays **“Account created successfully!”** with a **“Back to Home”** button (no auto-dashboard redirect).
   - **Sign In**: Credential validation against bcrypt hashes, JWT token issuance, protected routes, and logout clearing.

3. **Intelligent Role & Location Search Engine**:
   - **Semantic Role Matching**: Intelligently identifies related industry roles (e.g. searching *AI Engineer* matches *Artificial Intelligence Engineer*, *AI/ML Engineer*, *Machine Learning Engineer*, *Generative AI Engineer*, while excluding unrelated roles).
   - **Strict Location Matching**: Prevents mixing unrelated metros (e.g. *AI Engineer + Mumbai* strictly returns Mumbai, Mumbai Metropolitan, Navi Mumbai, and Thane; *AI Engineer + Chennai* returns Chennai; Bangalore and Bengaluru are canonicalized as equivalent).
   - **Dynamic Query Replacement**: Switching search from Mumbai to Chennai instantly replaces previous results with fresh Chennai results.

4. **Adzuna Job Aggregation & Normalization**:
   - Uses the **Adzuna API** via `ADZUNA_APP_ID` and `ADZUNA_APP_KEY` as the only active job provider.
   - The app intentionally avoids fake or guessed URLs and only shows application links that come from a real provider response.
   - Unified normalized schema across all sources.
   - In-memory 15-minute TTL caching to avoid redundant API hits.
   - Automatic cross-source deduplication.

5. **Interactive Filtering System**:
   - **Location**: Chennai, Mumbai, Bangalore, Hyderabad, Pune, Delhi NCR, Remote, Other
   - **Experience**: Fresher, 0–1 years, 1–3 years, 3–5 years, 5+ years
   - **Job Type**: Full-time, Part-time, Internship, Contract
   - **Work Mode**: On-site, Hybrid, Remote
   - **Minimum Salary**: Any salary, ₹3 LPA+, ₹5 LPA+, ₹8 LPA+, ₹10 LPA+
   - **Source**: Adzuna

6. **Job Details & Genuine Apply**:
   - Detailed breakdown with responsibilities, qualifications, and skill tags.
   - Genuine source application link (never fabricated URLs) + application modal tracking.

7. **Saved Jobs & Application Tracker**:
   - Bookmark and unsave jobs with persistent storage.
   - Comprehensive application lifecycle tracking with statuses: *Applied*, *Under Review*, *Interview*, *Selected*, *Rejected*.

8. **User Profile**:
   - Manage preferred roles, target cities, core skill badges, experience, and active resume.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite, React Router v6, Lucide React icons, Modern Responsive CSS
- **Backend**: Node.js, Express.js, REST APIs, JSON file persistence
- **Security**: bcryptjs, JSON Web Tokens (JWT), CORS, dotenv
- **Orchestration**: Concurrently (runs frontend & backend simultaneously)

---

## 🚀 Quick Start Guide

### 1. Installation
Install dependencies across root, server, and client:
```bash
npm run install:all
```

### 2. Configure Environment Variables
Copy the example configuration in `server/`:
```bash
cp server/.env.example server/.env
```

Configuration variables (`server/.env`):
```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_change_in_production

# Optional: Adzuna API
ADZUNA_APP_ID=YOUR_ADZUNA_APP_ID
ADZUNA_APP_KEY=YOUR_ADZUNA_APP_KEY
```

> **Important**: External application links can only come from a live provider response. Without API keys, the curated records still demonstrate search and filtering, but their Apply buttons correctly show that no verified application link is available. Do not replace those links with a source homepage.

After adding the Adzuna keys, restart the backend. Adzuna supplies `redirect_url`, which is preserved through the normalized response and used by the Apply button.

### 3. Run Development Server
To launch both backend (port 5000) and frontend (port 5173):
```bash
npm run dev
```

- **Frontend**: `http://localhost:5173`
- **Backend API**: `http://localhost:5000/api`

---

## 🧪 Automated Testing

Run the automated backend job search and strict location matching tests:
```bash
npm test --prefix server
```

The test suite automatically tests:
- **Test 1**: `AI Engineer` in `Mumbai` $\rightarrow$ AI/ML jobs in Mumbai
- **Test 2**: `AI Engineer` in `Chennai` $\rightarrow$ AI/ML jobs in Chennai
- **Test 3**: `Python Developer` in `Bangalore` $\rightarrow$ Python jobs in Bangalore / Bengaluru
- **Test 4**: `Data Analyst` in `Hyderabad` $\rightarrow$ Data Analyst jobs in Hyderabad
- **Test 5**: `UiPath Developer` in `Mumbai` $\rightarrow$ UiPath / RPA jobs in Mumbai
- **Test 6**: Sequential replacement test ($\text{Mumbai} \rightarrow \text{Chennai} \rightarrow \text{Bangalore}$) ensuring zero crosstalk between locations.

