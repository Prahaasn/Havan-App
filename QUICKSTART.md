# Haven - Quick Start Guide

Get Haven running in 5 minutes!

## Prerequisites Installed?

- ✅ Node.js (v20+)
- ✅ Xcode (for iOS) or Android Studio (for Android)
- ✅ CocoaPods

## Step 1: Install Dependencies

```bash
cd HavenApp
npm install
```

## Step 2: iOS Setup (Mac only)

```bash
cd ios
bundle install
bundle exec pod install
cd ..
```

## Step 3: Setup Supabase (5 minutes)

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Go to SQL Editor and paste contents of `supabase/schema.sql` → Run
4. Go to SQL Editor again and paste contents of `supabase/storage.sql` → Run
5. Get your credentials:
   - Go to Project Settings → API
   - Copy `Project URL` and `anon/public key`

## Step 4: Add Environment Variables

Create a `.env` file in the root:

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
```

**Note:** You'll need to install `react-native-config` to use these properly:

```bash
npm install react-native-config
cd ios && pod install && cd ..
```

## Step 5: Run the App!

### iOS:
```bash
npm run ios
```

### Android:
```bash
npm run android
```

## 🎉 You're Ready!

The app should now be running on your simulator/emulator.

### What You Can Do Now:

1. **Browse Screens** - Navigate between the 6 main tabs
2. **View UI** - Check out the futuristic design system
3. **Test Navigation** - Tab between Home, Wardrobe, Styles, Outfits, Calendar, Profile

### What Doesn't Work Yet (Needs Implementation):

- ❌ Onboarding flow (signup/login)
- ❌ Camera scanning
- ❌ Adding real items to wardrobe
- ❌ Outfit generation
- ❌ Calendar planning

These are planned for Phase 2 development.

## Troubleshooting

### Build Fails on iOS?

```bash
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..
npm run ios
```

### Metro Bundler Issues?

```bash
npm start -- --reset-cache
```

### Android Build Issues?

```bash
cd android
./gradlew clean
cd ..
npm run android
```

### TypeScript Errors?

All dependencies are properly typed. If you see errors:
```bash
npm install
```

## Next Steps

1. Read [docs/README.md](docs/README.md) for comprehensive documentation
2. Check [PROJECT_STATUS.md](PROJECT_STATUS.md) to see what's built and what's next
3. Start implementing Phase 2 features!

---

**Need Help?** Check the documentation or reach out to the development team.
