# Haven Edge Functions

This directory contains Supabase Edge Functions for the Haven clothing analysis system.

## Functions

### `analyze-clothing`

Main orchestrator function that:
1. Accepts a clothing image URL and user ID
2. Analyzes the image using Google Vision API
3. Detects clothing items (shirts, pants, shoes, etc.)
4. Extracts colors and patterns
5. Searches Amazon for matching product images
6. Stores results in the database
7. Returns detected items with product matches

**Endpoint:** `POST /functions/v1/analyze-clothing`

**Request Body:**
```json
{
  "imageUrl": "https://your-supabase-url.supabase.co/storage/v1/object/public/clothing-images/...",
  "userId": "uuid-of-user",
  "testMode": false
}
```

**Response:**
```json
{
  "success": true,
  "itemCount": 2,
  "items": [
    {
      "id": "uuid",
      "type": "shirt",
      "colors": ["blue", "white"],
      "pattern": "striped",
      "confidence": 0.95,
      "productImageUrl": "https://m.media-amazon.com/...",
      "productUrl": "https://amazon.com/dp/..."
    }
  ],
  "processingTimeMs": 3200
}
```

## Setup

### 1. Configure Secrets

In your Supabase Dashboard:
1. Go to **Project Settings** > **Edge Functions**
2. Add the following secrets:

| Secret Name | Description |
|-------------|-------------|
| `GOOGLE_VISION_API_KEY` | Your Google Cloud Vision API key |
| `AMAZON_SCRAPER_USER_AGENT` | (Optional) Custom user agent string |

### 2. Get Google Vision API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Enable the **Cloud Vision API**
4. Go to **APIs & Services** > **Credentials**
5. Create an **API Key**
6. (Recommended) Restrict the key to Vision API only

### 3. Deploy Functions

```bash
# Install Supabase CLI if not already installed
npm install -g supabase

# Login to Supabase
supabase login

# Link to your project
supabase link --project-ref your-project-ref

# Deploy all functions
supabase functions deploy

# Or deploy specific function
supabase functions deploy analyze-clothing
```

### 4. Run Database Migration

Run the migration to create the `clothing_items` table:

```bash
# In Supabase Dashboard SQL Editor, run:
# supabase/migrations/001_clothing_analysis.sql
```

Or use the CLI:
```bash
supabase db push
```

## Local Development

### Start Local Supabase

```bash
supabase start
```

### Serve Functions Locally

```bash
supabase functions serve --env-file ./supabase/.env.local
```

Create `supabase/.env.local`:
```env
GOOGLE_VISION_API_KEY=your-api-key
AMAZON_SCRAPER_USER_AGENT=Mozilla/5.0 (compatible; HavenApp/1.0)
```

### Test the Function

```bash
curl -X POST http://localhost:54321/functions/v1/analyze-clothing \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ANON_KEY" \
  -d '{
    "imageUrl": "https://example.com/shirt.jpg",
    "userId": "test-user-id",
    "testMode": true
  }'
```

## Architecture

```
supabase/functions/
├── _shared/
│   ├── colors.ts       # RGB to color name mapping
│   ├── vision.ts       # Google Vision API integration
│   ├── amazon.ts       # Amazon product scraper
│   ├── supabase-client.ts  # Database operations
│   └── cors.ts         # CORS configuration
└── analyze-clothing/
    └── index.ts        # Main function handler
```

## Rate Limiting

The Amazon scraper includes built-in rate limiting:
- 1 second delay between requests
- 3 retry attempts with exponential backoff (2s, 4s, 8s)
- Sequential processing to avoid overwhelming Amazon

## Error Handling

The function handles errors gracefully:
- Vision API failures return empty results
- Amazon scraper failures use placeholder images
- All errors are logged to `analysis_logs` table
- HTTP 500 responses include error details

## Placeholder Images

When Amazon scraping fails, placeholder images from Unsplash are used:
- Shirt: Professional t-shirt image
- Pants: Jeans/trousers image
- Shoes: Sneakers image
- Jacket: Jacket image
- etc.
