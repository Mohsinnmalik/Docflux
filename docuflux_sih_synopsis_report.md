# SMART INDIA HACKATHON (SIH) — FULL PROJECT SYNOPSIS & TECHNICAL WHITEPAPER

---

## **PROJECT TITLE: DocuFlux AI**
### **SUBTITLE:** Zero-Trust Ambient Clinical Scribe & Patient-Sovereign Health Vault
- **Problem Statement ID:** TA0068
- **Category:** MedTech / Healthcare / AI & Machine Learning / Cybersecurity & Privacy
- **Target Regulators & Standards:** ABDM (Ayushman Bharat Digital Mission), HIPAA, GDPR, HL7/FHIR
- **Team / Authors:** DocuFlux Innovation Team (Lead: Mohsin Malik)
- **Repository URL:** [github.com/Mohsinnmalik/Docflux](https://github.com/Mohsinnmalik/Docflux)
- **Deployment Platform:** Vercel (Unified Serverless Monorepo) + Cloudinary CDN + MongoDB Atlas

---

## 1. EXECUTIVE SUMMARY & ABSTRACT

**DocuFlux AI** is an enterprise-grade, privacy-first healthcare platform that bridges the gap between physician clinical efficiency and uncompromising patient data sovereignty. In contemporary healthcare environments, clinicians spend upwards of 2 to 3 hours daily on administrative Electronic Health Record (EHR) data entry for every hour of direct patient care. Concurrently, patients have zero granular control over how their highly sensitive medical histories, psychiatric notes, and chronic condition records are shared between clinics.

DocuFlux AI solves both systemic crises through a dual-engine architecture:
1. **Ambient Clinical AI Scribe:** Powered by Google Gemini 2.0 Flash and deep clinical heuristic fallbacks, the system captures real-time, unstructured doctor-patient spoken dialogues or audio notes and instantly transforms them into structured clinical encounters—including standardized ICD-10 diagnoses, exact pharmacological matrices (drug strength, frequency, route, duration, food timing), diagnostic laboratory orders, emergency red flag triaging, and dietary advisories.
2. **Zero-Trust Patient Consent Vault:** Utilizing anonymous short IDs (e.g., `#29c477`), patients hold total cryptographic control over their medical legacy. Doctors cannot arbitrarily query or view patient records. Instead, a cryptographically tracked **Granular Consent Handshake** requires patients to selectively toggle permissions (e.g., permitting the viewing of "Diagnoses" and "Scans" while locking down "Past Medicines" or "Psychiatric Records"). The backend enforces field-level data stripping directly at the API layer, guaranteeing zero unauthorized data transmission.
3. **Decentralized Media CDN:** Physical paper prescriptions, radiographic scans (X-Rays, MRIs), and pathology reports are securely digitized and stored via signed Cloudinary CDN integration with zero base64 database bloat.

---

## 2. PROBLEM DEFINITION & CLINICAL MOTIVATION

### 2.1 The Clinical Documentation Burden (Physician Burnout)
- **Administrative Fatigue:** Studies demonstrate that physicians spend over 35% of their working hours manually typing notes into legacy EHR systems. This reduces face-to-face patient interaction, impairs diagnostic attention, and drives clinical burnout.
- **Illegible Prescriptions & Medication Errors:** Handwritten prescriptions cause thousands of adverse drug events (ADEs) annually due to unreadable drug names, ambiguous dosages, and missed contraindications.

### 2.2 The Privacy & Consent Crisis in Healthcare
- **All-or-Nothing Access:** In conventional hospital software, once a healthcare provider is granted access to a patient's file, they can view the entire medical history. A dermatologist or dentist has no clinical need to view a patient's psychiatric therapy notes or gynecological records, yet existing systems lack the granularity to prevent this.
- **Vulnerability to Centralized Data Breaches:** Hospital databases are prime targets for ransomware and data theft. Storing unencrypted, fully linked identity records exposes sensitive patient histories.

### 2.3 Medical Data Fragmentation in India & Globally
- Patients in India and developing healthcare ecosystems carry physical paper files from clinic to clinic. These records are frequently lost, water-damaged, or unavailable during medical emergencies.
- Existing digital health initiatives (such as ABDM / ABHA) require robust, edge-friendly, intuitive applications that can operate in rural and urban clinics with minimal bandwidth and no expensive hardware prerequisites.

---

## 3. PROPOSED SOLUTION & CORE INNOVATIONS

DocuFlux AI addresses these issues with five core architectural innovations:

| Problem Domain | Legacy Approach | DocuFlux AI Innovation |
| :--- | :--- | :--- |
| **Documentation** | Manual typing or expensive human scribes | **Ambient AI Scribe** using Gemini 2.0 Flash with 7 specialty clinical fallbacks |
| **Prescription Safety** | Handwritten slips with high error rates | **Digital Structured Rx** with exact strength (mg), route, frequency, and food timing |
| **Patient Privacy** | All-or-nothing database access | **Zero-Trust Granular Consent Engine** with field-level backend stripping |
| **Identity Protection** | Plaintext Aadhaar / Mobile number search | **Anonymous Short Hash IDs (`#29c477`)** decoupling identity from records |
| **Scan & Document Storage** | Physical papers or local non-backed up hard disks | **Cloudinary Media Cloud CDN** with signed SHA-1 HMAC uploads |
| **Deployment Cost** | Heavy on-premise servers costing thousands of dollars | **Unified Serverless Monorepo** running on Vercel with zero infrastructure overhead |

---

## 4. END-TO-END SYSTEM ARCHITECTURE

DocuFlux AI is constructed as a modern, decoupled, yet unified monorepo architecture:

```
[ DOCTOR INTERFACE ]         [ PATIENT INTERFACE ]
         │                            │
         ▼                            ▼
┌────────────────────────────────────────────────────────┐
│     CLIENT LAYER: React 18 + Vite + Tailwind CSS      │
│  - DoctorDashboard.jsx  - ScribeFlow.jsx (3-Step AI)   │
│  - PatientDashboard.jsx - DoctorProfile.jsx           │
│  - Granular Consent Toggles & Web Speech Ingestion    │
└───────────────────────────┬────────────────────────────┘
                            │ HTTPS / REST (JWT Auth)
                            ▼
┌────────────────────────────────────────────────────────┐
│       VERCEL UNIFIED SERVERLESS GATEWAY (vercel.json)  │
│  - /api/* ──► Serverless Express Controller (api/index)│
│  - /*     ──► Built SPA Bundle (docuflux-frontend/dist)│
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│    BACKEND APPLICATION LAYER: Node.js & Express 5.x    │
│  ├── /routes/auth.js    (JWT, Role-Based Access Control)│
│  ├── /routes/cases.js   (Clinical Consultation Records) │
│  ├── /routes/consent.js (Zero-Trust Granular Engine)    │
│  ├── /routes/records.js (Medical Document Vault)       │
│  └── /routes/users.js   (Doctor & Patient Profiles)     │
└────────────┬─────────────────────────────┬─────────────┘
             │                             │
             ▼                             ▼
┌───────────────────────────┐ ┌──────────────────────────┐
│   AI & CLINICAL ENGINE    │ │   MEDIA & CLOUD CDN      │
│ - Google Gemini 2.0 Flash │ │ - Cloudinary REST API    │
│ - Multi-Specialty Parser  │ │ - Signed SHA-1 Uploads   │
│ - 7 Clinical Fallbacks    │ │ - Encrypted Rx Storage   │
└────────────┬──────────────┘ └────────────┬─────────────┘
             │                             │
             ▼                             ▼
┌────────────────────────────────────────────────────────┐
│   DATABASE LAYER: MongoDB Atlas (Mongoose ODM)         │
│  - Users Collection (Doctors & Patients with Short IDs)│
│  - Cases Collection (Full Encounters & Rx Data)        │
│  - Consents Collection (Field-Specific Permission Matrix│
│  - MedicalRecords Collection (Scans, Lab PDFs, URLs)   │
└────────────────────────────────────────────────────────┘
```

---

## 5. CORE MODULES & FUNCTIONAL SPECIFICATIONS

### 5.1 Module 1: Doctor Onboarding & Specialized Profiles
- **Multi-Role Login/Signup:** Seamless role switching between **Doctor** and **Patient**.
- **Specialty Differentiation:** Doctors register with their clinical specialty (Cardiology, Neurology, Pulmonology, Gastroenterology, Dentistry, Orthopedics, General Practice), License/Registration number, affiliated hospital/clinic, and years of clinical experience.
- **Dynamic Profile Management:** Dedicated profile page for doctors to maintain credentials, clinic operational hours, and contact details.

### 5.2 Module 2: Ambient AI Scribe & Clinical Review Board (`ScribeFlow.jsx`)
- **Speech-to-Text Ingestion:** Built-in Web Speech API integration capturing ambient doctor-patient consultations with live timer, pause/resume, and transcript visualization.
- **Rapid Specialty Presets:** 6 one-click realistic clinical encounter simulations for instant hackathon demonstrations:
  - *Cardiology:* Severe chest pressure, radiating arm pain, ST changes (Suspected ACS / Hypertension).
  - *Dentistry:* Throbbing molar pain, cold sensitivity, periapical abscess.
  - *Gastroenterology:* Epigastric burning, postprandial dyspepsia, GERD.
  - *Pulmonology:* Wheezing, productive cough, fever (Acute Bronchitis).
  - *Neurology:* Frontal throbbing headache, photophobia (Tension Migraine).
  - *Orthopedics:* Lumbar back pain, L5 radiculopathy.
- **Gemini 2.0 Flash Extraction Pipeline:** Formats unstructured consultations into a strict, validated clinical JSON schema:
  - `symptoms`: Array of identified patient complaints.
  - `diagnosis`: Formatted ICD-10 compliant medical diagnostic string.
  - `prescription`: Array of medication objects (`{ name, dosage, frequency, duration, route, instructions }`).
  - `labOrders`: Diagnostic laboratory tests, blood panels, and imaging investigations.
  - `dietaryAdvice`: Clinical lifestyle and nutritional recommendations.
  - `redFlags`: Critical emergency warning signs triggering immediate hospitalization.
  - `followUp`: Exact follow-up timeline (e.g., "7 days" or "Urgent if symptoms worsen").
- **Interactive Medical Review Board:** Doctors can review, edit ICD-10 diagnoses, modify medication dosages, add/remove lab orders, and approve the prescription before final cryptographic commitment to the database.
- **One-Click Clinical Summary Copy:** Formats an executive clinical slip ready to paste into legacy hospital portals or print out.

### 5.3 Module 3: Zero-Trust Granular Consent Handshake (`consent.js`)
- **The Short ID Concept:** Patients are issued unique 6-character short IDs (e.g., `#29c477`). Doctors query by this ID without knowing the patient's full personal identity beforehand.
- **Permission Matrix:** When requesting consent, doctors specify what they need. Patients are presented with an interactive authorization modal containing independent granular toggles:
  - `canViewDiagnosis` (Boolean)
  - `canViewMedicines` (Boolean)
  - `canViewScans` (Boolean)
  - `canViewHistory` (Boolean)
  - `canViewConsultations` (Boolean)
- **Backend Field-Level Stripping:** In `backend/routes/cases.js` and `consent.js`, when a doctor queries a patient's case history:
  - If `canViewMedicines === false`, the backend completely deletes the `prescription` array from the payload.
  - If `canViewScans === false`, scan images and file URLs are stripped.
  - If `canViewDiagnosis === false`, diagnoses are masked as `"Protected by Patient Consent"`.
  - The sensitive data never leaves the server, protecting against client-side browser inspection attacks.

### 5.4 Module 4: Cloudinary Media Cloud Integration (`cloudinary.js`)
- **Zero-Dependency Native Architecture:** Uses native Node.js `crypto` and `fetch` to interact directly with Cloudinary's v1_1 REST API.
- **Signed SHA-1 HMAC Uploads:** Media files (prescriptions, X-Rays, lab PDFs) are signed with timestamp and secret, uploaded to dedicated cloud folders (`docuflux_medical_records`), and returned as secure HTTPS CDN URLs.
- **Automatic Fallback:** If cloud credentials are not supplied, the system seamlessly preserves encrypted base64 representations so the application never breaks.

---

## 6. COMPLETE TECHNICAL STACK (A TO Z)

| Layer | Technology | Version / Specification | Rationale & Advantage |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | React.js | 18.2.0 | Declarative component hierarchy, virtual DOM efficiency |
| **Build Tooling** | Vite | 5.0.0 | Instant HMR (Hot Module Replacement), fast production bundling |
| **Styling & Design System** | Tailwind CSS | 3.3.5 | Utility-first responsive styling with custom clinical color tokens |
| **Icons & Micro-animations** | Lucide React + Framer Motion | Latest | Crisp medical iconography and smooth UX transitions |
| **Routing & State** | React Router DOM + SessionStorage | 6.18.0 | Isolated tab-based session persistence and clean routing |
| **HTTP Client** | Axios | 1.6.0 | Global JWT interceptors and standardized error handling |
| **Backend Runtime** | Node.js | 18.x / 20.x | High-throughput asynchronous event-driven I/O |
| **Backend Framework** | Express.js | 5.2.1 | Lightweight, battle-tested REST API routing and middleware |
| **Primary Database** | MongoDB Atlas | 7.x / Cloud | Flexible document schema ideal for polymorphic clinical notes |
| **Object Data Modeling** | Mongoose | 9.2.1 | Schema validation, connection caching for serverless environments |
| **AI LLM Engine** | Google Gemini 2.0 Flash | `@google/generative-ai` | Sub-second inference, free-tier availability, deep clinical reasoning |
| **AI Fallback Gateways** | Groq Cloud + OpenRouter | Llama 3.3 70B | High-speed backup LLMs when primary API reaches quota |
| **Authentication & Crypto** | JWT + bcryptjs | 9.0.3 / 3.0.3 | Industry standard salted hashing (10 rounds) and signed tokens |
| **Media & Scan Hosting** | Cloudinary CDN | REST API | Global CDN delivery, automatic image compression and optimization |
| **Cloud Hosting & Serverless**| Vercel | Monorepo v2 | Single-project deployment for both React and Express serverless |

---

## 7. DATABASE ARCHITECTURE & DATA SCHEMAS

### 7.1 User Schema (`backend/models/User.js`)
```javascript
{
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['doctor', 'patient'], default: 'patient' },
  shortId: { type: String, unique: true, index: true }, // e.g. #29c477
  
  // Doctor-Specific Attributes
  specialty: { type: String, default: 'General Physician' },
  licenseNumber: { type: String, default: '' },
  hospitalName: { type: String, default: '' },
  experienceYears: { type: Number, default: 0 },
  phone: { type: String, default: '' },

  // Patient-Specific Attributes
  dateOfBirth: { type: Date },
  bloodGroup: { type: String, enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] },
  allergies: [{ type: String }],
  chronicConditions: [{ type: String }],
  emergencyContact: { name: String, phone: String, relation: String },
  createdAt: { type: Date, default: Date.now }
}
```

### 7.2 Clinical Case / Consultation Schema (`backend/models/Case.js`)
```javascript
{
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  symptoms: [{ type: String }],
  diagnosis: { type: String, required: true }, // Standardized ICD-10 format
  
  // Pharmacological Matrix
  prescription: [{
    name: { type: String, required: true },
    dosage: { type: String, required: true },     // e.g. "500 mg"
    frequency: { type: String, required: true },  // e.g. "Twice daily (BD)"
    duration: { type: String, required: true },   // e.g. "5 days"
    route: { type: String, default: 'Oral' },
    instructions: { type: String }                // e.g. "After food"
  }],

  labOrders: [{ type: String }],                  // e.g. "CBC, Serum Ferritin"
  dietaryAdvice: { type: String },
  redFlags: [{ type: String }],                   // Emergency warning indicators
  followUp: { type: String },                     // e.g. "Review in 7 days"
  
  audioTranscript: { type: String },              // Raw ambient transcription
  prescriptionImage: { type: String },            // Base64 or Cloudinary URL
  createdAt: { type: Date, default: Date.now }
}
```

### 7.3 Consent Request Schema (`backend/models/Consent.js`)
```javascript
{
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected', 'revoked'], default: 'pending' },
  
  // Granular Access Matrix
  permissions: {
    canViewDiagnosis: { type: Boolean, default: true },
    canViewMedicines: { type: Boolean, default: false },
    canViewScans: { type: Boolean, default: false },
    canViewHistory: { type: Boolean, default: false },
    canViewConsultations: { type: Boolean, default: true }
  },
  
  requestedAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}
```

### 7.4 Medical Records Schema (`backend/models/MedicalRecord.js`)
```javascript
{
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  recordType: { type: String, enum: ['Prescription', 'Lab Report', 'Radiology/Scan', 'Discharge Summary', 'Other'] },
  fileUrl: { type: String },       // Cloudinary Secure HTTPS URL
  publicId: { type: String },      // Cloudinary Asset Public Identifier
  fileData: { type: String },      // Fallback base64 representation
  notes: { type: String },
  createdAt: { type: Date, default: Date.now }
}
```

---

## 8. REGULATORY COMPLIANCE, SECURITY & STANDARDS

### 8.1 ABDM (Ayushman Bharat Digital Mission) Alignment
- **Consent Manager Concept:** DocuFlux operates on the exact philosophical and architectural principles of the ABDM Electronic Consent Framework. Data flow is impossible without an active, unrevoked consent record.
- **FHIR & HL7 Readiness:** All clinical entities (Condition, MedicationRequest, DiagnosticReport) map directly to HL7 FHIR Release 4 resource standards, enabling easy bridging into national digital health ecosystems.
- **ABHA ID Integration Path:** The existing 6-character short ID seamlessly binds to 14-digit ABHA (Ayushman Bharat Health Account) numbers via ABDM gateway APIs.

### 8.2 HIPAA & GDPR Compliance Safeguards
- **Data Minimization (GDPR Art. 5):** Doctors only receive the exact fields authorized by the patient. Unauthorized fields are purged prior to JSON serialization.
- **Encryption at Rest and in Transit:** All client-server communication is over TLS 1.3. MongoDB Atlas utilizes AES-256 storage volume encryption. Cloudinary assets are delivered over secure HTTPS.
- **Session Isolation:** Tokens are kept in `sessionStorage` rather than `localStorage`, preventing persistent cross-tab token theft and automatically invalidating sessions upon browser tab closure.

---

## 9. COMPETITIVE ADVANTAGE & COMPARATIVE ANALYSIS

| Feature / Metric | DocuFlux AI | Nuance DAX (Microsoft) | Suki AI | Traditional EHR (Epic/Cerner) |
| :--- | :--- | :--- | :--- | :--- |
| **Licensing / Cost** | **100% Free / Open Source Tier** | ~$5,000+ per doctor/year | ~$400/month | Millions in enterprise licensing |
| **Patient Sovereignty**| **Yes (Granular Toggles)** | No (Provider-centric) | No (Provider-centric) | No (Hospital owns data) |
| **Hardware Required**| **Any Browser (PC/Phone)** | Specialized Microphones | Proprietary Mobile App | Heavy Workstations |
| **Emergency Red Flags**| **Automated Real-Time Alerts** | Retrospective Coding | Basic Reminders | Manual Physician Entry |
| **Multi-Cloud Storage**| **Cloudinary CDN + Atlas** | Azure Private Cloud | AWS Private Cloud | Proprietary On-Premise Servers|
| **Deployment Time** | **< 2 Minutes on Vercel** | Months of IT integration| Weeks of setup | 6 - 18 Months implementation |

---

## 10. SMART INDIA HACKATHON (SIH) FUTURE ROADMAP

### Phase 1: MVP & Foundation (Completed ✅)
- Full-stack unified monorepo running on Vercel with zero CORS friction.
- Ambient AI Scribe with Gemini 2.0 Flash and 7 clinical specialty presets.
- Zero-Trust Consent Handshake with backend field-level filtering.
- Doctor and Patient dashboards with digitized medical record viewer.
- Cloudinary media CDN for X-Ray, scan, and prescription uploads.

### Phase 2: National Healthcare Integration (Next for SIH Evaluation 🎯)
1. **Multilingual Speech Ingestion:** Integrate Whisper / Indic-Speech models to support Hindi, Marathi, Tamil, Telugu, and Hinglish doctor-patient dialogues.
2. **Official ABDM Sandbox Connect:** Connect DocuFlux consent handlers with the National Health Authority (NHA) ABDM Sandbox API for native ABHA ID verification.
3. **Automated WhatsApp / SMS Gateway:** Generate a secure, digitally signed PDF prescription with a tamper-proof QR code sent directly to the patient's WhatsApp using Twilio / Gupshup.
4. **Drug-Drug Interaction (DDI) Checker:** Cross-reference newly prescribed medications against patient known allergies and active prescriptions to sound instant auditory warnings for fatal drug interactions.

### Phase 3: Edge & Rural Deployment
- **Offline-First PWA (Progressive Web App):** Enable Primary Health Centers (PHCs) in rural areas with intermittent internet connectivity to run lightweight local clinical models and sync back to MongoDB when connectivity restores.
- **Federated Clinical Privacy:** Train localized diagnostic heuristics on anonymized clinical notes without ever centralizing patient identifiable health records.

---

## 11. CONCLUSION

**DocuFlux AI** proves that clinical speed and patient privacy do not have to be mutually exclusive. By leveraging the advanced reasoning capabilities of Gemini 2.0 Flash alongside a zero-trust cryptographic consent architecture, DocuFlux eliminates hours of documentation toil for doctors while returning full medical data ownership back to the patient. It represents a scalable, production-ready, low-cost solution directly aligned with the goals of modern digital healthcare initiatives like ABDM and global healthcare security mandates.
