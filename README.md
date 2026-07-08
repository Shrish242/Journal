# My Personal Blog

A classic, simple personal blog built with **Next.js 16**, **TypeScript**, **Tailwind CSS**, and **Firebase**.

## Features

- 📝 Blog posts with featured images, categories, and tags
- 🔍 Search by title, category, or tags
- 🔐 Password-protected admin panel (Firebase Auth)
- ✍️ Create / Edit / Delete posts
- 🖼️ Image upload to Firebase Storage OR paste a URL
- 📂 Category browsing
- 📱 Responsive layout
- ⚡ Deployed on Vercel

---

## Setup

### 1. Clone and install dependencies

```bash
git clone <your-repo>
cd blogsite
npm install
```

### 2. Create a Firebase project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable **Authentication** → Email/Password
4. Enable **Firestore Database** (start in test mode, then secure)
5. Enable **Firebase Storage**
6. Go to **Project Settings → Your apps → Web app** and copy the config

### 3. Configure environment variables

Edit `.env.local` and fill in your Firebase config:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

### 4. Create an admin user

In Firebase Console → Authentication → Users → Add user.  
Set the email and password for your admin account.

### 5. Add Firestore indexes

When you first run queries, Firebase may ask you to create composite indexes.
Click the link in the browser console error to auto-create them.

### 6. Set up Firestore Security Rules

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /blogs/{docId} {
      allow read: if resource.data.published == true;
      allow read, write: if request.auth != null;
    }
  }
}
```

### 7. Set up Storage Security Rules

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /blog-images/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

### 8. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
app/
  page.tsx              # Home page
  layout.tsx            # Root layout (Navbar + Footer)
  globals.css           # Global styles
  about/page.tsx        # About page
  blog/[slug]/page.tsx  # Individual blog post
  categories/
    page.tsx            # All categories
    [category]/page.tsx # Posts by category
  search/page.tsx       # Search results
  admin/
    page.tsx            # Admin login
    layout.tsx          # Admin layout
    dashboard/page.tsx  # Admin dashboard (list posts)
    new/page.tsx        # Create new post
    edit/[id]/page.tsx  # Edit existing post

components/
  Navbar.tsx            # Top navigation bar
  Footer.tsx            # Site footer
  PostCard.tsx          # Post preview card
  PostForm.tsx          # Create/edit form
  Sidebar.tsx           # Blog sidebar

lib/
  firebase.ts           # Firebase initialization
  posts.ts              # Firestore + Storage helpers
  utils.ts              # Date format, slug gen, truncate

types/
  blog.ts               # BlogPost type + categories list

context/
  AuthContext.tsx        # Firebase auth context
```

---

## Deploying to Vercel

1. Push to GitHub
2. Import in [Vercel](https://vercel.com)
3. Add all `NEXT_PUBLIC_FIREBASE_*` environment variables in Vercel dashboard
4. Deploy!
