# Backend Deployment on Render

This guide explains how to deploy the Smart Bengal backend on Render.

## Prerequisites

- GitHub repository with your code
- Render account (free tier available)

## Steps

### 1. Prepare Your Repository

Ensure your backend has:
- `requirements.txt` file
- `app.py` as the main entry point
- All necessary model files in the `models/` directory

### 2. Create a New Web Service on Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click "New +" and select "Web Service"
3. Connect your GitHub repository
4. Select the `smart_bengal` repository

### 3. Configure the Service

**Basic Settings:**
- Name: `smart-bengal-backend`
- Region: Choose closest to your users
- Branch: `main` (or your production branch)
- Root Directory: `backend`
- Runtime: `Python 3`

**Build Command:**
```bash
pip install -r requirements.txt
```

**Start Command:**
```bash
gunicorn app:app
```

**Instance Type:**
- Free tier is sufficient for testing
- Upgrade to paid for production use

### 4. Environment Variables

Add the following environment variables:

```
SECRET_KEY=your-secret-key-here
FLASK_ENV=production
DATABASE_URL=your-database-url (if using PostgreSQL)
```

### 5. Deploy

Click "Create Web Service" and Render will:
1. Clone your repository
2. Install dependencies
3. Start your application

### 6. Post-Deployment

Your API will be available at:
```
https://smart-bengal-backend.onrender.com
```

Update your frontend's `API_BASE_URL` to point to this address.

## Database Configuration

For production, use PostgreSQL:

1. Create a PostgreSQL database on Render
2. Copy the Internal Database URL
3. Update `SQLALCHEMY_DATABASE_URI` in your environment variables

## Model Files

Since model files (`.pkl`) can be large:

Option 1: Include in repository (if < 100MB)
Option 2: Upload to cloud storage (S3, Google Cloud Storage) and download on startup
Option 3: Retrain models on server during deployment

## Monitoring

- Check logs in Render dashboard
- Set up health check endpoint: `/health`
- Configure alerts for downtime

## SSL/HTTPS

Render provides free SSL certificates automatically.

## Common Issues

**Issue:** Application crashes on startup
**Solution:** Check logs for missing dependencies or environment variables

**Issue:** Models not found
**Solution:** Ensure model files are in the correct directory or accessible via cloud storage

**Issue:** Database connection errors
**Solution:** Verify DATABASE_URL environment variable

## Scaling

To handle more traffic:
1. Upgrade to a paid plan
2. Enable auto-scaling
3. Consider using Redis for caching
4. Implement database connection pooling
