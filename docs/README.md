# Haven - AI Wardrobe Optimizer

> Your personal AI-powered wardrobe organizer and outfit generator for teen boys and young men (ages 14-25).

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Architecture](#architecture)
- [Design System](#design-system)
- [API Integration](#api-integration)
- [Database Schema](#database-schema)
- [Future Enhancements](#future-enhancements)

---

## Overview

**Haven** is a React Native mobile application that helps users:
- Organize their wardrobe digitally
- Scan clothing items using AI (Google Vision API)
- Generate daily outfit recommendations
- Plan outfits for the week
- Discover new styles

### Target Audience
Teen boys and young men (14-25) who want to:
- Save time getting dressed
- Discover new styles
- Use all items in their wardrobe
- Plan outfits ahead of time

---

## Features

### ✅ Core Features (Implemented)

1. **Wardrobe Management**
   - Add clothing items manually or via camera scan
   - Categorize items (tops, bottoms, shoes, outerwear, accessories)
   - Track usage statistics (times worn, last worn)
   - Favorite items
   - Filter by category and search

2. **Outfit Generation**
   - AI-powered outfit suggestions
   - Style-based recommendations (Streetwear, Casual, Athleisure, etc.)
   - Occasion-based filtering (School, Weekend, Date, etc.)
   - Weather consideration
   - Save and favorite outfits

3. **Calendar Planning**
   - Plan outfits for upcoming days
   - Confirm daily outfits
   - Week overview
   - Quick regeneration

4. **Style Discovery**
   - 6+ curated style categories
   - Style-specific outfit examples
   - Brand recommendations
   - Personalized suggestions

5. **User Profile**
   - Style preferences
   - Color preferences
   - Wardrobe statistics
   - Usage tracking (streak, most/least worn items)
   - Settings and preferences

### 🔄 Planned Features

6. **AI Clothing Scanner**
   - Google Vision API integration
   - Background removal
   - Brand detection
   - Color analysis
   - Product matching (Amazon API)

7. **Onboarding Flow**
   - Welcome screen
   - Style selection
   - Color preferences
   - Body type (optional)
   - Goals selection
   - Sign up/authentication

8. **Advanced Features**
   - Weather API integration
   - Social sharing
   - Outfit ratings and feedback
   - Virtual try-on (future)
   - Shopping recommendations

---

## Tech Stack

### Frontend
- **React Native** (0.82.1) - Mobile framework
- **TypeScript** (strict mode) - Type safety
- **React Navigation** - Navigation
- **Reanimated 2** - Animations
- **React Native Gesture Handler** - Gestures
- **Linear Gradient** - Gradient effects
- **Blur** - Glass morphism effects
- **Haptic Feedback** - Touch feedback

### State Management
- **Zustand** - Global state
- **React Query** - Server state
- **Async Storage** - Local persistence

### Backend
- **Supabase** - Backend as a Service
  - Authentication
  - PostgreSQL database
  - Storage (images)
  - Edge Functions (AI processing)

### AI/ML
- **Google Vision API** - Clothing analysis
- **Amazon Product API** - Product matching

### Utilities
- **date-fns** - Date handling
- **lodash** - Utilities

---

## Project Structure

```
HavenApp/
├── src/
│   ├── app/
│   │   └── App.tsx                    # Root app component
│   ├── navigation/
│   │   ├── RootNavigator.tsx          # Main navigation (handles auth)
│   │   ├── TabNavigator.tsx           # Bottom tabs
│   │   └── types.ts                   # Navigation types
│   ├── screens/
│   │   ├── home/
│   │   │   └── HomeScreen.tsx         # Today's outfit screen
│   │   ├── wardrobe/
│   │   │   └── WardrobeScreen.tsx     # Wardrobe grid view
│   │   ├── styles/
│   │   │   └── StylesScreen.tsx       # Style categories
│   │   ├── outfits/
│   │   │   └── OutfitsScreen.tsx      # Saved/generated outfits
│   │   ├── calendar/
│   │   │   └── CalendarScreen.tsx     # Weekly planning
│   │   └── profile/
│   │       └── ProfileScreen.tsx      # User profile & settings
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.tsx             # Reusable button
│   │   │   ├── Card.tsx               # Glass morphism card
│   │   │   ├── Chip.tsx               # Filter chips
│   │   │   ├── Input.tsx              # Text input
│   │   │   ├── Modal.tsx              # Bottom sheet modal
│   │   │   ├── EmptyState.tsx         # Empty placeholder
│   │   │   └── LoadingSkeleton.tsx    # Shimmer loading
│   │   ├── wardrobe/
│   │   │   └── ClothingCard.tsx       # Clothing item card
│   │   └── outfits/
│   │       └── OutfitCard.tsx         # Outfit display card
│   ├── services/
│   │   ├── supabase.ts                # Supabase client & functions
│   │   └── storageService.ts          # Image upload/download
│   ├── store/
│   │   ├── useAuthStore.ts            # Auth state
│   │   ├── useWardrobeStore.ts        # Wardrobe items
│   │   ├── useOutfitStore.ts          # Outfits
│   │   └── useCalendarStore.ts        # Calendar plans
│   ├── theme/
│   │   ├── colors.ts                  # Color palette
│   │   ├── typography.ts              # Font styles
│   │   ├── spacing.ts                 # Spacing & radius
│   │   ├── effects.ts                 # Shadows & animations
│   │   └── index.ts                   # Theme exports
│   ├── types/
│   │   ├── clothing.ts                # Clothing types
│   │   ├── outfit.ts                  # Outfit types
│   │   ├── user.ts                    # User types
│   │   └── index.ts                   # Type exports
│   └── utils/
│       └── (utilities)
├── supabase/
│   ├── schema.sql                     # Database schema
│   ├── storage.sql                    # Storage policies
│   └── functions/
│       ├── analyze-clothing/          # AI clothing analysis
│       │   └── index.ts
│       └── find-products/             # Product matching
│           └── index.ts
├── android/                           # Android native code
├── ios/                               # iOS native code
└── docs/
    └── README.md                      # This file
```

---

## Setup Instructions

### Prerequisites

- Node.js (v20+)
- npm (v10+)
- React Native CLI
- Xcode (for iOS)
- Android Studio (for Android)
- Supabase account

### 1. Clone and Install

```bash
cd HavenApp
npm install
```

### 2. iOS Setup

```bash
cd ios
bundle install
bundle exec pod install
cd ..
```

### 3. Supabase Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com)

2. Run the database schema:
   - Go to SQL Editor in Supabase dashboard
   - Copy contents of `supabase/schema.sql`
   - Execute the SQL

3. Setup storage:
   - Go to Storage in Supabase dashboard
   - Copy contents of `supabase/storage.sql`
   - Execute the SQL

4. Get your credentials:
   - Project URL: `https://your-project.supabase.co`
   - Anon Key: Found in Project Settings > API

5. Create environment file:
```bash
# Create .env file in root
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Run the App

**iOS:**
```bash
npx react-native run-ios
```

**Android:**
```bash
npx react-native run-android
```

---

## Architecture

### State Management

Haven uses **Zustand** for global state management with separate stores for different domains:

1. **useAuthStore** - Authentication state
   - User profile
   - Login status
   - Tokens

2. **useWardrobeStore** - Wardrobe management
   - Items list
   - Filtering
   - CRUD operations

3. **useOutfitStore** - Outfit management
   - Saved outfits
   - Generated outfits
   - Operations

4. **useCalendarStore** - Calendar planning
   - Planned outfits
   - Date-based queries
   - Confirmation status

### Navigation Structure

```
RootNavigator (handles auth state)
├── Onboarding Stack (if not logged in)
│   ├── Welcome
│   ├── Style Selection
│   ├── Color Preferences
│   ├── Body Type
│   ├── Goals
│   └── Sign Up
└── Main Tab Navigator (if logged in)
    ├── Home Tab
    ├── Wardrobe Tab
    ├── Styles Tab
    ├── Outfits Tab
    ├── Calendar Tab
    └── Profile Tab
```

---

## Design System

### Futuristic Modern Aesthetic

The app features a dark-first design with:
- **Glass morphism** cards
- **Gradient** accents (cyan to purple)
- **Subtle neon** highlights
- **Smooth animations**
- **Haptic feedback**

### Color Palette

#### Dark Mode (Primary)
- Background: `#0A0A0F` (near black)
- Accent: `#00D4FF` (electric blue/cyan)
- Secondary: `#7B61FF` (purple)
- Success: `#00FF85` (neon green)

#### Light Mode
- Background: `#FFFFFF`
- Accent: `#007AFF` (iOS blue)
- Secondary: `#5856D6`

### Typography

Using system fonts with these styles:
- **Display**: 40px, bold (headers)
- **Title 1**: 28px, bold
- **Title 2**: 22px, semibold
- **Headline**: 17px, semibold
- **Body**: 15px, regular
- **Caption**: 13px, regular
- **Small**: 11px, medium

### Components

All components follow these principles:
- **Consistent** spacing and sizing
- **Accessible** touch targets (48px minimum)
- **Animated** interactions
- **Haptic** feedback
- **Loading** and error states

---

## API Integration

### Supabase

#### Authentication
```typescript
import { signUp, signIn, signOut } from './services/supabase';

// Sign up
const { data, error } = await signUp(email, password, name);

// Sign in
const { data, error } = await signIn(email, password);

// Sign out
await signOut();
```

#### Database Operations

```typescript
// Get items
const { data: items } = await getItems(userId);

// Add item
const { data: newItem } = await addItem({
  userId,
  name: 'Nike Hoodie',
  category: 'top',
  brand: 'Nike',
  // ...
});

// Update item
const { data: updated } = await updateItem(itemId, {
  timesWorn: 5,
  lastWorn: new Date().toISOString(),
});
```

#### Storage

```typescript
import { uploadImage, deleteImage } from './services/storageService';

// Upload image
const { url, error } = await uploadImage(userId, imageUri, 'hoodie.jpg');

// Delete image
await deleteImage(filePath);
```

### AI Services (To Be Implemented)

#### Google Vision API
```typescript
// Analyze clothing from image
const analysis = await analyzeClothing(imageBase64);
// Returns: { category, brand, colors, confidence }
```

#### Amazon Product API
```typescript
// Find matching products
const matches = await findProductMatches(analysis);
// Returns: ProductMatch[]
```

---

## Database Schema

### Tables

1. **users** - Extended user profiles
   - id, email, name, avatar_url
   - preferences (JSONB)
   - stats (JSONB)
   - onboarding_completed

2. **items** - Clothing items
   - id, user_id, brand, name, category
   - colors (JSONB), size, image_url
   - times_worn, last_worn
   - is_favorite, tags

3. **outfits** - Outfit collections
   - id, user_id, name, style, occasion
   - rating, times_worn, weather
   - is_favorite

4. **outfit_items** - Junction table
   - outfit_id, item_id, position

5. **outfit_calendar** - Planned outfits
   - user_id, outfit_id, date
   - confirmed

### Row Level Security

All tables have RLS enabled with policies:
- Users can only access their own data
- Automatic policy checks using `auth.uid()`

---

## Future Enhancements

### Phase 2 (Next 3 months)
- [ ] Complete AI scanning implementation
- [ ] Onboarding flow
- [ ] Weather API integration
- [ ] Push notifications
- [ ] Social sharing

### Phase 3 (6 months)
- [ ] Virtual try-on (AR)
- [ ] Shopping recommendations
- [ ] Style challenges
- [ ] Community features
- [ ] In-app purchases (premium features)

### Phase 4 (1 year)
- [ ] Machine learning personalization
- [ ] Brand partnerships
- [ ] Influencer collaborations
- [ ] Sustainability scoring
- [ ] Clothing rental integration

---

## Contributing

This is a proprietary project. For questions or issues, contact the development team.

---

## License

Copyright © 2025 Haven. All rights reserved.

---

## Support

For support, email [support@haven.app](mailto:support@haven.app)

---

**Built with ❤️ for the next generation of style-conscious young men**
