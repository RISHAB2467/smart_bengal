# Frontend Deployment on Vercel

This guide explains how to deploy the Smart Bengal frontend on Vercel.

## Prerequisites

- GitHub repository with your code
- Vercel account (free tier available)

## Steps

### 1. Prepare Your Repository

Ensure your frontend has:
- `package.json` with all dependencies
- Build scripts configured
- Environment variables for API endpoint

### 2. Deploy to Vercel

**Option A: Using Vercel CLI**

```bash
# Install Vercel CLI
npm i -g vercel

# Navigate to frontend directory
cd frontend

# Deploy
vercel
```

**Option B: Using Vercel Dashboard**

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New Project"
3. Import your GitHub repository
4. Select the `frontend` directory as the root

### 3. Configure Project Settings

**Build Settings:**
- Framework Preset: `Create React App`
- Build Command: `npm run build`
- Output Directory: `build`
- Install Command: `npm install`

**Root Directory:**
- Set to `frontend` if your repo has multiple folders

### 4. Environment Variables

Add the following environment variable:

```
REACT_APP_API_URL=https://smart-bengal-backend.onrender.com/api
```

### 5. Deploy

Click "Deploy" and Vercel will:
1. Install dependencies
2. Build your React app
3. Deploy to edge network
4. Provide a production URL

### 6. Custom Domain (Optional)

1. Go to Project Settings > Domains
2. Add your custom domain
3. Configure DNS records as instructed
4. Vercel provides free SSL certificate

## Production URL

Your app will be available at:
```
https://smart-bengal.vercel.app
```

or your custom domain.

## Automatic Deployments

Vercel automatically deploys:
- **Production**: Commits to `main` branch
- **Preview**: Pull requests and other branches

## Environment Variables by Environment

Set different API URLs for different environments:

**Production:**
```
REACT_APP_API_URL=https://smart-bengal-backend.onrender.com/api
```

**Preview:**
```
REACT_APP_API_URL=https://staging-backend.onrender.com/api
```

## Performance Optimization

### 1. Enable Edge Caching

Vercel automatically caches static assets at the edge.

### 2. Image Optimization

Use Next.js Image component or optimize images before deployment.

### 3. Code Splitting

React automatically code-splits with lazy loading:

```javascript
const AdminPanel = lazy(() => import('./pages/AdminPanel'));
```

### 4. Bundle Analysis

Add to package.json:
```json
"analyze": "source-map-explorer 'build/static/js/*.js'"
```

## Monitoring

- View deployment logs in Vercel dashboard
- Set up error tracking (Sentry, LogRocket)
- Monitor Core Web Vitals in Analytics

## Common Issues

**Issue:** API calls failing
**Solution:** Verify REACT_APP_API_URL is correct and backend allows CORS

**Issue:** Build failing
**Solution:** Check build logs for missing dependencies or syntax errors

**Issue:** Environment variables not working
**Solution:** Ensure they start with `REACT_APP_` and restart build

**Issue:** 404 on refresh
**Solution:** Vercel handles this automatically for React Router

## Security Headers

Add `vercel.json` in frontend root:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

## Rollback

If a deployment has issues:
1. Go to Deployments tab
2. Find previous working deployment
3. Click "..." menu
4. Select "Promote to Production"

## CI/CD Integration

Vercel integrates with:
- GitHub (automatic)
- GitLab
- Bitbucket

Every push triggers a new deployment with preview URL.
