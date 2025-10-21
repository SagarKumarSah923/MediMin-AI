# Deployment Guide - MediMin-AI Frontend

This guide will help you deploy the MediMin-AI frontend to Render.

## Prerequisites

1. **Render Account**: Sign up at [render.com](https://render.com)
2. **GitHub Repository**: Your code should be in a GitHub repository
3. **Backend API**: Your Django backend should be deployed and accessible

## Deployment Steps

### 1. Prepare Your Repository

Make sure your `frontend` folder contains all the necessary files:
- `package.json`
- `render.yaml`
- `env.example`
- All source code files

### 2. Deploy to Render

#### Option A: Using Render Dashboard (Recommended)

1. **Login to Render Dashboard**
   - Go to [dashboard.render.com](https://dashboard.render.com)
   - Sign in with your GitHub account

2. **Create New Static Site**
   - Click "New +" button
   - Select "Static Site"

3. **Connect Repository**
   - Connect your GitHub account if not already connected
   - Select your repository
   - Choose the branch (usually `main` or `master`)

4. **Configure Build Settings**
   - **Name**: `medimin-ai-frontend`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `build`

5. **Set Environment Variables**
   ```
   REACT_APP_API_URL=https://your-backend-url.onrender.com/api
   REACT_APP_ENVIRONMENT=production
   REACT_APP_VERSION=1.0.0
   NODE_VERSION=18.17.0
   ```

6. **Deploy**
   - Click "Create Static Site"
   - Wait for the build to complete (usually 2-5 minutes)

#### Option B: Using render.yaml (Infrastructure as Code)

1. **Push render.yaml to Repository**
   - The `render.yaml` file is already configured
   - Push your code to GitHub

2. **Deploy via Render Dashboard**
   - Go to Render Dashboard
   - Click "New +" → "Blueprint"
   - Connect your repository
   - Render will automatically detect and use the `render.yaml` configuration

### 3. Configure Custom Domain (Optional)

1. **Add Custom Domain**
   - Go to your static site settings
   - Click "Custom Domains"
   - Add your domain (e.g., `app.medimin-ai.com`)

2. **Update DNS**
   - Add a CNAME record pointing to your Render URL
   - Wait for DNS propagation (up to 24 hours)

### 4. Environment Variables

Set these environment variables in your Render dashboard:

#### Required Variables
```
REACT_APP_API_URL=https://your-backend-url.onrender.com/api
REACT_APP_ENVIRONMENT=production
REACT_APP_VERSION=1.0.0
```

#### Optional Variables
```
REACT_APP_GOOGLE_ANALYTICS_ID=your-ga-id
REACT_APP_SENTRY_DSN=your-sentry-dsn
REACT_APP_ENABLE_ANALYTICS=true
REACT_APP_ENABLE_PWA=true
```

### 5. Update API Configuration

Update your `src/utils/api.js` to use the production API URL:

```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://your-backend-url.onrender.com/api';
```

## Post-Deployment Checklist

- [ ] Verify the site loads correctly
- [ ] Test all navigation links
- [ ] Check API connectivity
- [ ] Test chatbot functionality
- [ ] Verify form submissions
- [ ] Check responsive design on mobile
- [ ] Test performance and loading times

## Troubleshooting

### Common Issues

1. **Build Fails**
   - Check Node.js version (should be 18.17.0)
   - Verify all dependencies are in package.json
   - Check for TypeScript errors

2. **API Connection Issues**
   - Verify REACT_APP_API_URL is correct
   - Check CORS settings on backend
   - Ensure backend is deployed and accessible

3. **Routing Issues**
   - Verify render.yaml has the rewrite rule for SPA routing
   - Check that all routes redirect to index.html

4. **Environment Variables Not Working**
   - Ensure variables start with REACT_APP_
   - Redeploy after adding new variables
   - Check variable names match exactly

### Performance Optimization

1. **Enable Gzip Compression**
   - Already configured in render.yaml

2. **Set Proper Cache Headers**
   - Static assets: 1 year cache
   - HTML files: no cache

3. **Optimize Images**
   - Use WebP format when possible
   - Compress images before upload

## Monitoring and Analytics

1. **Render Metrics**
   - Monitor build times and deployment status
   - Check error logs in Render dashboard

2. **Application Monitoring**
   - Add Google Analytics (optional)
   - Implement error tracking with Sentry (optional)

## Security Considerations

1. **Headers Configuration**
   - Security headers are configured in render.yaml
   - X-Frame-Options, X-Content-Type-Options, etc.

2. **Environment Variables**
   - Never commit sensitive data to repository
   - Use Render's environment variable system

## Backup and Recovery

1. **Code Backup**
   - Your code is safely stored in GitHub
   - Regular commits ensure version history

2. **Configuration Backup**
   - Document all environment variables
   - Keep render.yaml in version control

## Support

- **Render Documentation**: [render.com/docs](https://render.com/docs)
- **Render Support**: Available through dashboard
- **React Deployment Guide**: [create-react-app.dev/docs/deployment](https://create-react-app.dev/docs/deployment)

## Cost Considerations

- **Free Tier**: 750 hours/month for static sites
- **Paid Plans**: Start at $7/month for more resources
- **Custom Domains**: Free with paid plans

Your MediMin-AI frontend should now be successfully deployed on Render! 🚀
