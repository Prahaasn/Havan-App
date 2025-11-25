# Supabase Setup Guide for Haven

Complete guide to setting up Supabase backend for the Haven app.

---

## Part 1: Create Supabase Project

### 1. Sign Up / Sign In
- Go to [supabase.com](https://supabase.com)
- Create a free account or sign in

### 2. Create New Project
- Click **"New Project"**
- Fill in:
  - **Name:** Haven App
  - **Database Password:** (choose a strong password - save it!)
  - **Region:** Choose closest to you
- Click **"Create new project"**
- Wait 2-3 minutes for project to be ready

---

## Part 2: Setup Database

### 1. Run Database Schema

1. In your Supabase project, click **"SQL Editor"** in the sidebar
2. Click **"New query"**
3. Open `supabase/schema.sql` in your Haven project
4. **Copy all contents** of the file
5. **Paste** into the SQL Editor
6. Click **"Run"** (or press Cmd+Enter)
7. You should see: ✅ **"Success. No rows returned"**

### 2. Setup Storage Policies

1. Still in SQL Editor, click **"New query"**
2. Open `supabase/storage.sql` in your Haven project
3. **Copy all contents**
4. **Paste** into the SQL Editor
5. Click **"Run"**
6. You should see: ✅ **"Success"**

### 3. Verify Tables Created

1. Click **"Table Editor"** in sidebar
2. You should see these tables:
   - ✅ users
   - ✅ items
   - ✅ outfits
   - ✅ outfit_items
   - ✅ outfit_calendar

---

## Part 3: Get Your Credentials

### 1. Get Project URL and Anon Key

1. Click **"Project Settings"** (gear icon in sidebar)
2. Click **"API"** in the settings menu
3. You'll see:

   **Project URL:**
   ```
   https://abcdefghijk.supabase.co
   ```

   **API Keys:**
   - `anon` `public` key (starts with `eyJ...`)

4. **Copy both values** - you'll need them next!

---

## Part 4: Add Credentials to Haven App

### Option A: Quick Setup (For Testing)

**Best for:** Quick testing, just want to see it work

1. Open `src/services/supabase.ts`
2. Find lines 7-8:
   ```typescript
   const SUPABASE_URL = Config.SUPABASE_URL || 'https://your-project.supabase.co';
   const SUPABASE_ANON_KEY = Config.SUPABASE_ANON_KEY || 'your-anon-key';
   ```

3. Replace with your actual values:
   ```typescript
   const SUPABASE_URL = 'https://abcdefghijk.supabase.co';
   const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3M...';
   ```

4. Save the file

✅ **Done!** Your app is now connected to Supabase.

⚠️ **Warning:** Don't commit this file to Git with real credentials!

---

### Option B: Proper Setup with Environment Variables (Recommended)

**Best for:** Production, sharing code, security

#### 1. Install react-native-config

```bash
npm install react-native-config
```

#### 2. Install iOS dependencies

```bash
cd ios
pod install
cd ..
```

#### 3. Create `.env` file

```bash
cp .env.example .env
```

Or manually create `.env` in the project root with:

```env
SUPABASE_URL=https://abcdefghijk.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3M...
```

Replace with your actual credentials!

#### 4. Verify .gitignore

Make sure `.env` is in `.gitignore` (it already is! ✅)

#### 5. Rebuild the app

```bash
# Clean and rebuild
npm start -- --reset-cache

# In a new terminal
npm run ios
# or
npm run android
```

---

## Part 5: Test the Connection

### Quick Test in App.tsx

Add this test to `src/app/App.tsx`:

```typescript
import { useEffect } from 'react';
import { supabase } from '../services/supabase';

// Inside your App component
useEffect(() => {
  // Test Supabase connection
  supabase.from('users').select('count').then(({ data, error }) => {
    if (error) {
      console.log('❌ Supabase connection failed:', error.message);
    } else {
      console.log('✅ Supabase connected successfully!');
    }
  });
}, []);
```

### Check the logs:

**iOS:**
```bash
# In Metro bundler terminal, you should see:
✅ Supabase connected successfully!
```

**Android:**
```bash
# In Metro bundler or logcat:
✅ Supabase connected successfully!
```

---

## Part 6: Enable Authentication

### 1. Configure Auth Providers

1. In Supabase dashboard, go to **Authentication** → **Providers**
2. Enable **Email** provider (should be enabled by default)
3. (Optional) Configure social providers:
   - Google
   - Apple
   - GitHub

### 2. Configure Email Settings

1. Go to **Authentication** → **Email Templates**
2. Customize email templates (optional)
3. Set your **Site URL** to your app's URL (for deep linking later)

---

## Part 7: Setup Storage (For Images)

### 1. Verify Storage Bucket

1. Go to **Storage** in sidebar
2. You should see a bucket: **clothing-images**
3. If not, create it manually:
   - Click **"New bucket"**
   - Name: `clothing-images`
   - Public: ✅ **Yes** (for image sharing)
   - Click **"Create bucket"**

### 2. Test Image Upload (Later)

When you implement the camera feature, images will be stored here.

---

## Troubleshooting

### Error: "Invalid API key"
- ✅ Double-check you copied the **anon/public** key (not service_role)
- ✅ Make sure there are no extra spaces in `.env`
- ✅ Restart Metro bundler after changing `.env`

### Error: "relation 'users' does not exist"
- ✅ Make sure you ran `schema.sql` successfully
- ✅ Check Table Editor to see if tables exist
- ✅ Try running the schema again

### Error: "row level security policy"
- ✅ Make sure RLS policies were created (included in schema.sql)
- ✅ Try signing in/up - RLS only applies to authenticated users

### Can't connect to Supabase
- ✅ Check your internet connection
- ✅ Verify Project URL is correct
- ✅ Check Supabase project status (supabase.com/dashboard)

### Changes to .env not working
```bash
# Clean everything and rebuild
npm start -- --reset-cache

# iOS
cd ios && pod install && cd ..
npm run ios

# Android
cd android && ./gradlew clean && cd ..
npm run android
```

---

## Security Best Practices

### ✅ DO:
- Use environment variables for credentials
- Keep `.env` in `.gitignore`
- Use Row Level Security (RLS) policies
- Use `anon` key for client-side (already configured)
- Validate all user inputs

### ❌ DON'T:
- Commit credentials to Git
- Use `service_role` key in the app (it's for server-side only)
- Disable RLS policies
- Share your credentials publicly
- Hardcode credentials in source files (use `.env`)

---

## Next Steps

After Supabase is configured:

1. ✅ Run the app and test navigation
2. ✅ Implement onboarding/signup flow
3. ✅ Test user registration
4. ✅ Start adding items to wardrobe
5. ✅ Test all CRUD operations

---

## Need Help?

- **Supabase Docs:** [docs.supabase.com](https://supabase.com/docs)
- **Haven Docs:** See [docs/README.md](docs/README.md)
- **Quick Start:** See [QUICKSTART.md](QUICKSTART.md)

---

**Your Supabase backend is now ready for Haven! 🚀**
