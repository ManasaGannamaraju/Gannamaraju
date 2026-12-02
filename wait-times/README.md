# Wait Times (demo)

**Live demo:** https://manasagannamaraju.github.io/Gannamaraju/wait-times/

A tiny queueing demo: click **Join Queue** to get a token. You're given a random
anonymous name, a joined-at timestamp, and the next available appointment slot
(5 slots, 20 minutes apart, 9:00–10:20 AM). The list is live and shared — anyone
who opens the page sees the same queue.

It's a static page (`index.html` + `app.js`) backed by a free Firebase Firestore
database, so it works on GitHub Pages with no server to run or pay for.

## One-time setup (free)

1. Go to https://console.firebase.google.com → **Add project** → give it any
   name → you can skip Google Analytics → **Create project**.
2. In the left sidebar: **Build → Firestore Database → Create database**.
   Choose any region, start in **production mode** (we'll set our own rules).
3. Go to the **Rules** tab of Firestore and replace the contents with what's
   in [`firestore.rules`](./firestore.rules) in this folder, then **Publish**.
4. Back in **Project settings** (gear icon) → scroll to **Your apps** →
   click the `</>` (Web) icon → register an app (any nickname, no hosting
   needed) → copy the `firebaseConfig` object it gives you.
5. Paste those values into [`firebase-config.js`](./firebase-config.js) in
   this folder, replacing the `REPLACE_ME` placeholders.
6. Commit and push. Since this whole project already deploys via GitHub
   Pages, the page will be live at:
   `https://manasagannamaraju.github.io/Gannamaraju/wait-times/`

## Notes

- The Firebase config values are not secret — they just identify your
  project to the client SDK. Access control is handled by `firestore.rules`.
- Because there's no login, `firestore.rules` allows anyone to read/write
  this demo's data. That's fine for a sample/demo, but don't reuse these
  open rules for anything with real or sensitive data.
- A "Reset demo data" link at the bottom of the page clears the queue for
  everyone, so you can re-demo it without waiting for all 5 slots to fill.
