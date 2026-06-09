# Vercel Deployment Guide for PropChain Frontend

## Prerequisites
- Node.js 18+ installed
- Git repository initialized
- Vercel account (https://vercel.com)
- Backend API deployed or accessible

## Deployment Steps

### 1. Prepare Your Project
```bash
# Install dependencies
npm install

# Test build locally
npm run build

# Verify build output
npm run preview
```

### 2. Set Up Git Repository
```bash
git add .
git commit -m "Prepare frontend for Vercel deployment"
git push origin main
```

### 3. Deploy to Vercel

#### Option A: Using Vercel CLI
```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy project
vercel

# For production deployment
vercel --prod
```

#### Option B: Using Vercel Dashboard
1. Go to https://vercel.com/dashboard
2. Click "Add New" → "Project"
3. Import your Git repository
4. Configure build settings:
   - **Framework**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Set Environment Variables (see step 4 below)
6. Click "Deploy"

### 4. Configure Environment Variables

In Vercel Dashboard:
1. Go to Project Settings → Environment Variables
2. Add the following variables:

```
VITE_API_URL=https://your-backend-api-domain.com
VITE_API_ENDPOINT=https://your-backend-api-domain.com/api
```

Replace `your-backend-api-domain.com` with your actual backend URL.

### 5. Configure CORS on Backend

Update your backend server to allow requests from your Vercel domain:

```javascript
// In server/config/cors.js or server.js
const corsOptions = {
  origin: [
    'http://localhost:3000',
    'http://localhost:5173',
    'https://your-vercel-domain.vercel.app'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
};
```

### 6. Configure API Calls

Update your API client to use the environment variable:

```javascript
// Example: src/services/apiClient.js
const API_URL = import.meta.env.VITE_API_ENDPOINT || 'http://localhost:3001/api';

const apiClient = axios.create({
  baseURL: API_URL,
  withCredentials: true
});
```

### 7. Verify Deployment

- Check Vercel Dashboard for deployment status
- Visit your Vercel URL
- Test API calls to backend
- Monitor logs in Vercel dashboard for any errors

## Project Structure for Vercel

```
propchain/
├── src/                 # React application
├── public/             # Static assets
├── vite.config.js      # Vite configuration
├── vercel.json         # Vercel configuration
├── .env.example        # Environment variables template
├── package.json        # Updated with build script
└── index.html          # Entry HTML file
```

## Important Notes

⚠️ **Frontend Only Deployment**: This deployment includes only the React frontend. Your backend server must be deployed separately (to Heroku, Railway, AWS, etc.).

✅ **Automatic Deployments**: Once connected to GitHub/GitLab, Vercel will automatically deploy when you push to the main branch.

✅ **Zero Configuration**: Vercel auto-detects Vite and uses appropriate settings.

## Troubleshooting

### Build Fails
- Check `npm run build` works locally
- Verify all environment variables are set
- Check Node.js version compatibility

### API Calls Fail
- Verify backend API URL in environment variables
- Check CORS configuration on backend
- Ensure backend is running/deployed

### Blank Page After Deployment
- Check browser console for errors
- Verify `dist/` folder was created
- Check Vercel deployment logs

## Additional Resources

- [Vercel Docs](https://vercel.com/docs)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [React Router Deployment](https://reactrouter.com/en/main/guides/ssr)

## Next Steps

1. Deploy backend API separately
2. Update environment variables with backend URL
3. Test full application flow
4. Set up custom domain (optional)
5. Configure analytics and monitoring
