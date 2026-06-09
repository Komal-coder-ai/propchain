# Automatic Deployment Setup Guide

## Overview
This project is configured for automatic deployment to Vercel with GitHub Actions CI/CD pipeline.

### Deployment Flow
```
Push to GitHub (main branch)
         ↓
GitHub Actions Workflow Triggers
         ↓
Install Dependencies & Build
         ↓
Automatic Deploy to Vercel (Production)
         ↓
Vercel deploys to https://propchain.vercel.app
```

---

## Setup Instructions

### Step 1: Generate Vercel Token
1. Go to https://vercel.com/account/tokens
2. Click "Create Token"
3. Name: `propchain-deploy-token`
4. Copy the token (you won't see it again)

### Step 2: Get Vercel Project IDs
1. Go to https://vercel.com/dashboard
2. Select your project `propchain`
3. Go to Settings → General
4. Copy:
   - **Project ID** (also called VERCEL_PROJECT_ID)
   - **Org ID** under "Team" (also called VERCEL_ORG_ID)

### Step 3: Add GitHub Secrets
1. Go to your GitHub repo: https://github.com/Komal-coder-ai/propchain
2. Click **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret** and add these 5 secrets:

| Secret Name | Value | Source |
|---|---|---|
| `VERCEL_TOKEN` | Your Vercel token | Step 1 |
| `VERCEL_ORG_ID` | Your Org ID | Step 2 |
| `VERCEL_PROJECT_ID` | Your Project ID | Step 2 |
| `VITE_API_ENDPOINT` | https://your-backend.com/api | Your backend URL |
| `VITE_API_URL` | https://your-backend.com | Your backend URL |

### Step 4: Verify Connection
1. Make a small commit and push to main branch:
```bash
git add .
git commit -m "Setup automatic deployment"
git push origin main
```

2. Go to your GitHub repo → **Actions** tab
3. You should see the `Deploy to Vercel` workflow running
4. Wait for it to complete (usually 2-5 minutes)

---

## How It Works

### Main Branch (Production)
- **Trigger**: Push to `main` branch
- **Action**: Builds and deploys to production on Vercel
- **URL**: https://propchain.vercel.app

### Pull Requests (Preview)
- **Trigger**: Create a pull request against `main`
- **Action**: Builds and creates a preview deployment
- **Comment**: Vercel posts deployment link in PR comments

### Develop Branch (Optional Preview)
- **Trigger**: Push to `develop` branch
- **Action**: Creates preview deployment
- **Use**: For testing before merging to main

---

## Deployment Checklist

Before each deployment, ensure:

- [ ] Code is tested locally: `npm run build`
- [ ] No console errors in browser
- [ ] API endpoints are configured correctly
- [ ] Environment variables are set in Vercel
- [ ] Backend API is running/deployed
- [ ] CORS is configured on backend

---

## Monitoring Deployments

### GitHub Actions Logs
```
Repository → Actions → Select Workflow → Select Run
```

### Vercel Deployments
```
Dashboard → Select Project → Deployments
```

### Real-time Logs
```
Vercel Dashboard → Deployments → Select Deployment → View Function Logs
```

---

## Environment Variables

### Local Development
```bash
# .env.local (create this file, don't commit)
VITE_API_ENDPOINT=http://localhost:3001/api
VITE_API_URL=http://localhost:3001
```

### Vercel Production
Set in: **Project Settings → Environment Variables**

```
VITE_API_ENDPOINT=https://your-api.com/api
VITE_API_URL=https://your-api.com
```

---

## Troubleshooting

### Deployment Fails
**Check:**
- ✓ GitHub Actions logs for build errors
- ✓ Vercel logs for deployment errors
- ✓ Environment variables are set correctly
- ✓ `npm run build` works locally

### API Calls Return 404
**Check:**
- ✓ Backend API is running
- ✓ VITE_API_ENDPOINT is correct
- ✓ CORS is enabled on backend
- ✓ Backend is deployed/accessible

### Blank Page After Deploy
**Check:**
- ✓ Browser console for JavaScript errors
- ✓ Network tab for failed requests
- ✓ Vercel deployment completed successfully

### Cancel a Deployment
1. Go to Vercel Dashboard
2. Select your project
3. Click on the deployment
4. Click "Cancel" button

---

## Rollback (Undo Deployment)

### Via Vercel Dashboard
1. Go to **Deployments**
2. Find the previous working deployment
3. Click **Promote to Production**

### Via Git Revert
```bash
# Revert last commit
git revert HEAD
git push origin main

# Automatic redeployment will trigger
```

---

## Branch Protection Rules (Optional)

To prevent accidental deployments to production:

1. Go to GitHub → Settings → Branches
2. Click **Add rule**
3. For branch name: `main`
4. Enable:
   - ✓ Require status checks to pass
   - ✓ Require reviews before merging

---

## Manual Deployment (Without GitHub)

If GitHub Actions fails, deploy manually:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

---

## Next Steps

1. ✅ Add GitHub Secrets (Step 3)
2. ✅ Make a test commit to trigger workflow
3. ✅ Monitor the deployment in GitHub Actions
4. ✅ Verify deployment on Vercel
5. ✅ Test your live application

---

## Support Resources

- [Vercel Documentation](https://vercel.com/docs)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Vite Documentation](https://vitejs.dev/)
- [React Router Docs](https://reactrouter.com/)

---

**Your frontend is now configured for automatic deployment!** 🚀
