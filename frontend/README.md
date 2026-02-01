# Startup Benefits & Partnerships Platform

A full-stack web application that provides early-stage startups access to exclusive SaaS deals and benefits.  
Some deals are public, while others are restricted and require user verification.

This project focuses on **clean architecture, correct flow, authentication, authorization, and UI clarity**, as per the assignment requirements.

---

## 🚀 Tech Stack

### Frontend
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion (animations)

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- REST APIs

---

## 🧠 Application Overview

### Target Users
- Startup founders
- Early-stage teams
- Indie hackers

### Core Features
- User registration & login
- Browse available SaaS deals
- Locked deals with verification requirement
- Claim eligible deals
- Dashboard to track claimed deals and status

---

## 🔐 Authentication & Authorization

- JWT-based authentication
- Token is generated on login/registration
- Token is stored on the client (localStorage)
- Protected backend routes validate JWT
- Authorization rules:
  - Only authenticated users can claim deals
  - Unverified users **cannot claim locked deals**
  - Duplicate claims are prevented at the database level

---

## 🔁 End-to-End Flow

### 1. User Authentication
- User registers or logs in
- Backend validates credentials
- JWT token is issued and stored on frontend

### 2. Browse Deals
- Frontend fetches deals from `/api/deals`
- Deals are shown with:
  - Category
  - Description
  - Locked / Unlocked status

### 3. Deal Details
- User opens `/deals/[id]`
- Full deal information is shown
- UI clearly indicates eligibility and lock status

### 4. Claim Deal
- Claim request sent to `/api/claims/:dealId`
- Backend validates:
  - JWT
  - Deal existence
  - User verification (for locked deals)
  - Duplicate claims
- Claim is created with status `pending`

### 5. User Dashboard
- `/dashboard` is a protected route
- Fetches user’s claimed deals from `/api/claims/my`
- Shows:
  - Deal information
  - Claim status (pending / approved)

---

## 🗂️ Database Design

### User
- name
- email (unique)
- password (hashed)
- isVerified
- timestamps

### Deal
- title
- description
- category
- partnerName
- eligibility
- isLocked

### Claim
- user (reference)
- deal (reference)
- status (pending / approved)
- unique index on (user + deal)

---

## 🧩 Backend Design Considerations

- Clear separation of routes, controllers, and models
- Centralized authentication middleware
- Validation at API and database level
- Proper HTTP status codes and error messages
- Indexed claims to prevent duplicates
- Easily extensible for future features (admin approval, verification flow)

---

## 🎨 UI & UX Considerations

- Clean SaaS-style layout
- High-contrast, readable UI
- Card-based deal listing
- Clear locked/unlocked indicators
- Smooth page transitions
- Subtle hover and click micro-interactions
- Animations enhance usability without overuse

---

## ⚠️ Known Limitations

- User verification is simulated via `isVerified` flag
- No admin panel for approving claims
- No logout button (token removal can be added)
- Token stored in localStorage (acceptable for assignment scope)

---

## 🔧 Production Improvements

- Use HTTP-only cookies for JWT
- Add refresh token mechanism
- Implement admin verification workflow
- Add role-based access (admin / user)
- Improve form validation & error UX
- Add pagination & filtering for deals
- Add automated tests (Jest / Playwright)

---

## ▶️ How to Run Locally

### Backend
```bash
cd backend
npm install
npm run dev

