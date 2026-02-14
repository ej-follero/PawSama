# PawSama Developer Setup Guide

This guide will help you set up the PawSama development environment.

## Prerequisites

- Node.js 18+ and pnpm
- PostgreSQL database
- Google Cloud account (for Maps API)
- Cloudinary account (for image storage)

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/pawsama"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Google Maps API
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="your-google-maps-api-key"

# Cloudinary
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# SMS Provider (if applicable)
SMS_API_KEY="your-sms-api-key"
```

## Google Maps API Setup

### Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Note your project ID

### Step 2: Enable Required APIs

Enable the following APIs in your Google Cloud project:
- **Maps JavaScript API** (for interactive maps)
- **Geocoding API** (for address to coordinates conversion)

To enable:
1. Navigate to "APIs & Services" > "Library"
2. Search for each API
3. Click "Enable"

### Step 3: Create API Key

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "API Key"
3. Copy the API key
4. (Recommended) Restrict the API key:
   - Click "Restrict Key"
   - Under "API restrictions", select "Restrict key"
   - Choose "Maps JavaScript API" and "Geocoding API"
   - Under "Application restrictions", set HTTP referrers for production

### Step 4: Enable Billing ⚠️ IMPORTANT

**Google Maps requires billing to be enabled**, even for free tier usage:

1. Go to "Billing" in Google Cloud Console
2. Link a billing account to your project
3. **Note**: Google provides $200 free credit per month, which covers:
   - ~28,000 map loads per month
   - ~40,000 geocoding requests per month
   - Most small to medium applications stay within free tier

### Step 5: Add API Key to Environment

Add your API key to `.env`:
```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="your-api-key-here"
```

## Troubleshooting Google Maps Errors

### Error: "BillingNotEnabledMapError"

**Cause**: Billing is not enabled on your Google Cloud project.

**Solution**:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project
3. Navigate to "Billing"
4. Link a billing account
5. Wait 2-5 minutes for changes to propagate
6. Refresh your application

**Note**: The app includes error handling that will:
- Suppress console errors
- Show a user-friendly error message
- Display a fallback list view instead of the map

### Error: "Google Maps API key not configured"

**Cause**: The `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` environment variable is missing or empty.

**Solution**:
1. Check your `.env` file exists
2. Verify the variable name is exactly `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`
3. Restart your development server after adding the variable
4. Ensure `.env` is not in `.gitignore` (but don't commit it!)

### Error: "REQUEST_DENIED" in Geocoding API

**Causes**:
- API key restrictions are too strict
- Required APIs are not enabled
- Billing is not enabled

**Solution**:
1. Check API restrictions on your API key
2. Verify "Maps JavaScript API" and "Geocoding API" are enabled
3. Ensure billing is enabled
4. Check API key is correct in `.env`

## Installation

1. **Install dependencies**:
   ```bash
   pnpm install
   ```

2. **Set up database**:
   ```bash
   pnpm prisma generate
   pnpm prisma db push
   ```

3. **Run development server**:
   ```bash
   pnpm dev
   ```

4. **Open browser**:
   Navigate to `http://localhost:3000`

## Database Setup

1. Create a PostgreSQL database
2. Update `DATABASE_URL` in `.env`
3. Run migrations:
   ```bash
   pnpm prisma migrate dev
   ```

## Testing Google Maps Locally

1. Ensure billing is enabled (see above)
2. Add your API key to `.env`
3. Restart the dev server
4. Navigate to a page with the map component
5. Check browser console for any errors

## Production Deployment

### Environment Variables

Set all environment variables in your hosting platform:
- Vercel: Project Settings > Environment Variables
- Netlify: Site Settings > Environment Variables
- Other platforms: Follow their documentation

### API Key Restrictions

For production, restrict your API key:
1. Go to Google Cloud Console > Credentials
2. Edit your API key
3. Under "Application restrictions":
   - Select "HTTP referrers (web sites)"
   - Add your production domain (e.g., `https://pawsama.ph/*`)
4. Under "API restrictions":
   - Select "Restrict key"
   - Choose only the APIs you need

### Monitoring Usage

Monitor your Google Maps API usage:
1. Go to Google Cloud Console > APIs & Services > Dashboard
2. View usage metrics
3. Set up billing alerts to avoid unexpected charges

## Additional Resources

- [Google Maps JavaScript API Documentation](https://developers.google.com/maps/documentation/javascript)
- [Geocoding API Documentation](https://developers.google.com/maps/documentation/geocoding)
- [Google Cloud Billing](https://cloud.google.com/billing/docs)
- [Error Messages Reference](https://developers.google.com/maps/documentation/javascript/error-messages)
