-- Migration: Add clothing analysis support
-- Description: Creates tables for storing Vision API detected clothing items

-- ==================== CLOTHING_ITEMS TABLE ====================
-- Stores clothing items detected from images via Vision API
CREATE TABLE IF NOT EXISTS public.clothing_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,

  -- Detection data
  type TEXT NOT NULL CHECK (type IN ('shirt', 'pants', 'shoes', 'jacket', 'shorts', 'hat', 'dress', 'skirt', 'sweater', 'coat', 'accessory')),
  color TEXT[] DEFAULT ARRAY[]::TEXT[], -- Array of color names
  pattern TEXT, -- striped, plaid, solid, floral, etc.

  -- Product matching data
  product_image_url TEXT,
  product_url TEXT,
  product_asin TEXT, -- Amazon ASIN

  -- Detection metadata
  confidence NUMERIC(4, 3) CHECK (confidence >= 0 AND confidence <= 1),
  source_image_url TEXT, -- Original uploaded image URL
  bounding_box JSONB, -- {x, y, width, height} for object localization

  -- Timestamps
  detected_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for faster queries
CREATE INDEX IF NOT EXISTS clothing_items_user_id_idx ON public.clothing_items(user_id);
CREATE INDEX IF NOT EXISTS clothing_items_type_idx ON public.clothing_items(type);
CREATE INDEX IF NOT EXISTS clothing_items_detected_at_idx ON public.clothing_items(detected_at);

-- Update trigger
CREATE TRIGGER update_clothing_items_updated_at BEFORE UPDATE ON public.clothing_items
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable RLS
ALTER TABLE public.clothing_items ENABLE ROW LEVEL SECURITY;

-- RLS Policies for clothing_items
CREATE POLICY "Users can view own clothing items" ON public.clothing_items
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own clothing items" ON public.clothing_items
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own clothing items" ON public.clothing_items
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own clothing items" ON public.clothing_items
  FOR DELETE USING (auth.uid() = user_id);

-- Service role policy for edge functions
CREATE POLICY "Service role can manage all clothing items" ON public.clothing_items
  FOR ALL USING (auth.jwt()->>'role' = 'service_role');

-- ==================== ANALYSIS_LOGS TABLE ====================
-- Logs for debugging and monitoring Vision API calls
CREATE TABLE IF NOT EXISTS public.analysis_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  image_url TEXT,
  status TEXT CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  items_detected INTEGER DEFAULT 0,
  vision_response JSONB,
  error_message TEXT,
  processing_time_ms INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS analysis_logs_user_id_idx ON public.analysis_logs(user_id);
CREATE INDEX IF NOT EXISTS analysis_logs_status_idx ON public.analysis_logs(status);

-- Enable RLS
ALTER TABLE public.analysis_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies for analysis_logs
CREATE POLICY "Users can view own analysis logs" ON public.analysis_logs
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Service role can manage all analysis logs" ON public.analysis_logs
  FOR ALL USING (auth.jwt()->>'role' = 'service_role');
