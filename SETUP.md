# My Routine App — Setup Guide

## What you'll need (all free, ~20 minutes)
- GitHub account (to host the code)
- Supabase account (database + login)
- Vercel account (to publish the app)

---

## Step 1 — Create GitHub account & upload code

1. Go to https://github.com and click **Sign up**
2. After signing in, click **New repository** (green button)
3. Name it `my-routine-app`, keep it **Public**, click **Create repository**
4. Click **uploading an existing file**
5. Upload ALL the files from this folder keeping the same folder structure
6. Click **Commit changes**

---

## Step 2 — Set up Supabase (database)

1. Go to https://supabase.com and click **Start your project**
2. Sign up and click **New project**
3. Give it a name (e.g. `my-routine`), set a database password, click **Create**
4. Wait ~2 minutes for the project to be ready
5. Go to **SQL Editor** (left sidebar)
6. Copy and paste the entire contents of `supabase-schema.sql` and click **Run**
7. Go to **Settings → API** and copy:
   - **Project URL** → you'll need this
   - **anon public key** → you'll need this

---

## Step 3 — Deploy on Vercel

1. Go to https://vercel.com and click **Sign up with GitHub**
2. Click **Add New Project**
3. Find and import your `my-routine-app` repository
4. Before deploying, click **Environment Variables** and add:
   - `REACT_APP_SUPABASE_URL` → paste your Supabase Project URL
   - `REACT_APP_SUPABASE_ANON_KEY` → paste your Supabase anon key
5. Click **Deploy** and wait ~2 minutes
6. Vercel gives you a URL like `my-routine-app.vercel.app` — that's your app! 🎉

---

## Step 4 — Enable email auth in Supabase

1. In Supabase, go to **Authentication → Providers**
2. Make sure **Email** is enabled (it is by default)
3. Optionally go to **Authentication → Email Templates** to customize signup emails

---

## You're done! 🎉

Your app is live. Share the Vercel URL with anyone you want.
Each person creates their own account and has their own private routine.

---

## Adding your routine data

When you first log in, the app loads with Joyce's default routine.
You can edit everything directly in the app using Edit mode.

---

## Questions?
Bring this guide back to Claude and ask anything — step by step help available!
