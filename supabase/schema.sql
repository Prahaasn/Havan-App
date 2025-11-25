-- Haven App - Supabase Database Schema

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==================== USERS TABLE ====================
-- Extended user profile (linked to auth.users)
CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  avatar_url TEXT,
  preferences JSONB DEFAULT '{
    "styles": [],
    "colors": [],
    "bodyType": null,
    "goals": [],
    "darkMode": true,
    "notifications": {
      "dailyOutfit": true,
      "weeklyPlan": true,
      "lowUsage": true
    }
  }'::jsonb,
  stats JSONB DEFAULT '{
    "totalItems": 0,
    "totalOutfits": 0,
    "currentStreak": 0,
    "longestStreak": 0
  }'::jsonb,
  onboarding_completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ==================== ITEMS TABLE ====================
-- Clothing items in wardrobe
CREATE TABLE public.items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  brand TEXT,
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('top', 'bottom', 'shoes', 'outerwear', 'accessory')),
  colors JSONB DEFAULT '[]'::jsonb, -- Array of {name, hex}
  size TEXT,
  image_url TEXT,
  local_image_uri TEXT,
  times_worn INTEGER DEFAULT 0,
  last_worn TIMESTAMP WITH TIME ZONE,
  purchase_date TIMESTAMP WITH TIME ZONE,
  price NUMERIC(10, 2),
  is_favorite BOOLEAN DEFAULT FALSE,
  tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster queries
CREATE INDEX items_user_id_idx ON public.items(user_id);
CREATE INDEX items_category_idx ON public.items(category);
CREATE INDEX items_is_favorite_idx ON public.items(is_favorite);

-- ==================== OUTFITS TABLE ====================
-- Saved and generated outfits
CREATE TABLE public.outfits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  name TEXT,
  style TEXT NOT NULL CHECK (style IN ('casual', 'streetwear', 'athleisure', 'smart-casual', 'skate', 'minimal')),
  occasion TEXT NOT NULL CHECK (occasion IN ('school', 'weekend', 'date', 'sports', 'hangout', 'formal', 'other')),
  rating NUMERIC(3, 1) CHECK (rating >= 1 AND rating <= 10),
  is_favorite BOOLEAN DEFAULT FALSE,
  times_worn INTEGER DEFAULT 0,
  last_worn TIMESTAMP WITH TIME ZONE,
  weather TEXT CHECK (weather IN ('hot', 'warm', 'cool', 'cold')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster queries
CREATE INDEX outfits_user_id_idx ON public.outfits(user_id);
CREATE INDEX outfits_style_idx ON public.outfits(style);
CREATE INDEX outfits_is_favorite_idx ON public.outfits(is_favorite);

-- ==================== OUTFIT_ITEMS TABLE ====================
-- Junction table for outfit -> items relationship
CREATE TABLE public.outfit_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  outfit_id UUID NOT NULL REFERENCES public.outfits(id) ON DELETE CASCADE,
  item_id UUID NOT NULL REFERENCES public.items(id) ON DELETE CASCADE,
  position INTEGER NOT NULL, -- Order of items in outfit
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(outfit_id, item_id)
);

-- Index for faster queries
CREATE INDEX outfit_items_outfit_id_idx ON public.outfit_items(outfit_id);
CREATE INDEX outfit_items_item_id_idx ON public.outfit_items(item_id);

-- ==================== OUTFIT_CALENDAR TABLE ====================
-- Calendar planning for outfits
CREATE TABLE public.outfit_calendar (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  outfit_id UUID NOT NULL REFERENCES public.outfits(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  confirmed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, date) -- One outfit per day
);

-- Index for faster queries
CREATE INDEX outfit_calendar_user_id_idx ON public.outfit_calendar(user_id);
CREATE INDEX outfit_calendar_date_idx ON public.outfit_calendar(date);

-- ==================== TRIGGERS ====================

-- Update updated_at timestamp on row update
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_items_updated_at BEFORE UPDATE ON public.items
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_outfits_updated_at BEFORE UPDATE ON public.outfits
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_outfit_calendar_updated_at BEFORE UPDATE ON public.outfit_calendar
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ==================== ROW LEVEL SECURITY ====================

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.outfits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.outfit_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.outfit_calendar ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.users
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Items policies
CREATE POLICY "Users can view own items" ON public.items
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own items" ON public.items
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own items" ON public.items
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own items" ON public.items
  FOR DELETE USING (auth.uid() = user_id);

-- Outfits policies
CREATE POLICY "Users can view own outfits" ON public.outfits
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own outfits" ON public.outfits
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own outfits" ON public.outfits
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own outfits" ON public.outfits
  FOR DELETE USING (auth.uid() = user_id);

-- Outfit items policies
CREATE POLICY "Users can view outfit items" ON public.outfit_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.outfits
      WHERE outfits.id = outfit_items.outfit_id
      AND outfits.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert outfit items" ON public.outfit_items
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.outfits
      WHERE outfits.id = outfit_items.outfit_id
      AND outfits.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update outfit items" ON public.outfit_items
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.outfits
      WHERE outfits.id = outfit_items.outfit_id
      AND outfits.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete outfit items" ON public.outfit_items
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.outfits
      WHERE outfits.id = outfit_items.outfit_id
      AND outfits.user_id = auth.uid()
    )
  );

-- Calendar policies
CREATE POLICY "Users can view own calendar" ON public.outfit_calendar
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own calendar" ON public.outfit_calendar
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own calendar" ON public.outfit_calendar
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own calendar" ON public.outfit_calendar
  FOR DELETE USING (auth.uid() = user_id);

-- ==================== FUNCTIONS ====================

-- Function to create user profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on auth.users insert
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
