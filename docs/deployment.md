# HackArena Deployment Guide

## Deployment Targets

HackArena is fully optimized for single-click deployment to **Vercel**, **Netlify**, or any Node.js environment.

## Vercel Deployment

1. Push code repository to GitHub/GitLab.
2. Import project into Vercel Dashboard.
3. Configure Build Settings:
   - Framework Preset: `Next.js`
   - Build Command: `npm run build`
   - Output Directory: `.next`
4. Set Environment Variables:
   - `GEMINI_API_KEY`: *(Optional)* Generative AI key for live LLM responses.
   - `AI_MENTOR_MODEL`: *(Optional)* Default: `gemini-1.5-flash`.

## Verification Commands
```bash
# Verify static build
npm run build

# Start local production server
npm run start
```
