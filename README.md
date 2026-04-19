# OnlyShitters

A silly photo-voting gallery site. Users upload images, other users vote, the most-voted photo wins the "Most Voted" spot. Built as a no-framework static site with Firebase (Firestore + Auth + Hosting) on the backend and Cloudinary for image storage.

> **Note:** This is a joke/novelty project. The name is a placeholder gag. Use at your own risk — the usual caveats about running a user-generated content site (moderation, hosting TOS, trademark risk with similar-sounding brand names) apply.

## Stack

- Static HTML/CSS/JS — no build step
- **Cloudinary** (free tier) — image uploads
- **Firebase Firestore** — photo metadata + votes
- **Firebase Auth** (anonymous + email/password for admin) — vote deduplication + admin access
- **Firebase Hosting** — static site serving

## Features

- Photo uploads (10MB limit, Cloudinary unsigned preset)
- One vote per user per photo (tracked via anonymous auth UID)
- Real-time gallery (Firestore listeners)
- Monthly "Most Voted" winner
- Content warning gate on first visit
- Report button — 5 reports auto-hides a photo
- Admin panel (`/admin.html`) with email/password login for hiding/deleting
- Ko-fi tip button + post-action tip prompt
- Grungy bathroom-wall aesthetic (tile background, marker fonts, biro-blue graffiti)

## Setup

You'll need:

- A [Firebase](https://firebase.google.com) project (free Spark tier is fine)
- A [Cloudinary](https://cloudinary.com) account with an **unsigned** upload preset
- [Node.js](https://nodejs.org) + the Firebase CLI (`npm install -g firebase-tools`)

### 1. Clone and configure

```bash
git clone https://github.com/YOUR_USERNAME/onlyshitters.git
cd onlyshitters
cp config.example.js config.js
```

Edit `config.js` and fill in your Cloudinary + Firebase values.

### 2. Set up Firebase

In the Firebase Console:

- **Authentication** → enable both **Anonymous** and **Email/Password** providers
- **Authentication** → **Users** → add an admin user; copy their UID
- **Firestore Database** → create a database (start in test mode, we'll lock it down next)
- Link the CLI to your project: `firebase use --add`

### 3. Set Firestore rules

Edit `firestore.rules` — replace `YOUR_ADMIN_UID_HERE` with the admin UID you copied above.

Deploy rules:

```bash
firebase deploy --only firestore:rules
```

### 4. Run locally

```bash
python -m http.server 8000
# or: npx serve .
```

Then open `http://localhost:8000`. `file://` won't work because Firebase Auth requires an origin.

### 5. Deploy

```bash
firebase deploy
```

The admin panel is at `/admin.html`.

## Security notes

- `config.js` is gitignored. Don't commit real credentials.
- Firebase client configs (apiKey, etc.) are designed to be public — security is enforced by Firestore rules, not by hiding the config.
- The admin UID in `firestore.rules` is the only server-side admin check. Keep your admin email/password strong.
- Cloudinary uploads use an **unsigned preset** which means anyone with your cloud name can upload. Limit the preset (formats, file size, folder) in the Cloudinary settings to reduce abuse risk.

## Licence

Do what you like with this code, but don't call your fork OnlyShitters too or we'll both get sued.
