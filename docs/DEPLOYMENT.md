# Deployment Guide

## Automatic Redeployment Setup

This guide explains how to set up automatic redeployment so that publishing content changes in Hygraph triggers a new Vercel deployment automatically.

### Prerequisites

- Vercel project connected to your Git repository
- Hygraph project with the LandingPage content model

### Step 1: Create Vercel Deploy Hook

1. Go to your Vercel project dashboard: https://vercel.com/dashboard
2. Select your project
3. Navigate to **Settings** → **Git** → **Deploy Hooks**
4. Click **Create Hook**
5. Configure the hook:
   - **Name**: `Hygraph Content Update`
   - **Branch**: `main` (or your production branch)
6. Click **Create Hook**
7. **Copy the webhook URL** (you'll need it in the next step)

### Step 2: Add Webhook in Hygraph

1. Go to your Hygraph project: https://app.hygraph.com
2. Navigate to **Settings** → **Webhooks**
3. Click **Create** or **Add Webhook**
4. Configure the webhook:
   - **Name**: `Vercel Deploy`
   - **URL**: Paste the Vercel deploy hook URL from Step 1
   - **Method**: `POST`
   - **Trigger**: Select `PUBLISH` event
   - **Models**: Select `LandingPage`
   - **Include Payload**: Optional (not required for deploy hooks)
5. Click **Create** or **Save**

### Step 3: Test the Integration

1. Go to **Content** → **Landing Page** in Hygraph
2. Make a small change to any field
3. Click **Save**
4. Click **Publish**
5. Go to your Vercel project dashboard → **Deployments**
6. You should see a new deployment triggered within ~30 seconds
7. Wait for the deployment to complete (~1-2 minutes)
8. Visit your live site to verify the changes are visible

### Troubleshooting

**Webhook not triggering:**
- Verify the webhook URL is correct in Hygraph
- Check that the webhook is enabled (toggle in Hygraph webhook settings)
- Ensure you clicked **Publish**, not just **Save**

**Deployment fails:**
- Check Vercel deployment logs for errors
- Verify `HYGRAPH_ENDPOINT` environment variable is set in Vercel
- Ensure the Hygraph API is accessible (check token if using authenticated endpoint)

**Changes not visible after deployment:**
- Clear your browser cache
- Check that you published to the PUBLISHED stage, not just DRAFT
- Verify the deployment completed successfully in Vercel

### Environment Variables

Ensure these environment variables are set in Vercel:

- `HYGRAPH_ENDPOINT`: Your Hygraph Content API endpoint URL
- `HYGRAPH_TOKEN`: (Optional) If your API requires authentication

To set environment variables in Vercel:
1. Go to **Settings** → **Environment Variables**
2. Add each variable for Production, Preview, and Development
3. Redeploy after adding variables

### Content Publishing Workflow

1. **Edit** content in Hygraph (DRAFT stage)
2. **Preview** changes locally if needed
3. **Publish** when ready (triggers Vercel deployment)
4. **Wait** ~2-3 minutes for deployment to complete
5. **Verify** changes on live site

### Notes

- Only PUBLISH events trigger redeployment (not saves to DRAFT)
- Each publish creates a new deployment in Vercel
- Deployments typically take 1-3 minutes
- You can view deployment history in Vercel dashboard
