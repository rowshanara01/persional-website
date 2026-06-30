# Rowshanara Akhter — Portfolio (Next.js)

## 🚀 Run করার নিয়ম

### Step 1 — Node.js install করুন
https://nodejs.org থেকে Node.js (LTS version) ইন্সটল করুন।

### Step 2 — Project folder-এ যান
```bash
cd rowshanara-next
```

### Step 3 — Dependencies install করুন
```bash
npm install
```

### Step 4 — Development server চালু করুন
```bash
npm run dev
```

Browser-এ যান: **http://localhost:3000**

---

## 📦 Production Build

```bash
npm run build
npm run start
```

---

## 🌐 Deploy (Free)

### Vercel (সবচেয়ে সহজ, Next.js-এর নিজের প্ল্যাটফর্ম):
1. https://vercel.com এ যান
2. GitHub-এ repo push করুন, তারপর "Import Project"
3. Done! Automatic deploy হবে।

### Netlify:
1. `npm run build` চালান
2. `.next` output Netlify-তে Next.js runtime দিয়ে deploy করুন (Netlify-র Next.js plugin auto-detect করবে)

---

## 📁 Project Structure

```
rowshanara-next/
├── src/
│   ├── app/
│   │   ├── layout.tsx      ← root layout, fonts, metadata
│   │   ├── page.tsx        ← homepage (assembles all sections)
│   │   └── globals.css     ← global styles, variables, cursor
│   └── components/
│       ├── Cursor.tsx       ← custom circle cursor
│       ├── Navbar.tsx       ← sticky nav + mobile drawer
│       ├── Hero.tsx / .module.css  ← home section
│       ├── Skills.tsx
│       ├── Experience.tsx
│       ├── Projects.tsx
│       ├── About.tsx
│       ├── Contact.tsx
│       └── Footer.tsx
├── public/
│   └── profile.jpg          ← your photo
├── package.json
├── next.config.js
└── tsconfig.json
```
