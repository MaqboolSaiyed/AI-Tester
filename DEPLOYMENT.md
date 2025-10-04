# Deployment Guide 🚀

This guide will help you deploy the AI Website Tester to Vercel.

## Prerequisites

- GitHub account
- Vercel account
- Google Gemini API key

## Step 1: Prepare the Repository

1. **Initialize Git** (if not already done)
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Create GitHub Repository**
   - Go to GitHub and create a new repository
   - Name it `ai-website-tester` (or your preferred name)
   - Don't initialize with README (we already have one)

3. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/yourusername/ai-website-tester.git
   git branch -M main
   git push -u origin main
   ```

## Step 2: Deploy on Vercel

1. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "New Project"
   - Import your `ai-website-tester` repository

2. **Configure Environment Variables**
   - In the Vercel dashboard, go to your project settings
   - Navigate to "Environment Variables"
   - Add the following variable:
     - **Name**: `GEMINI_API_KEY`
     - **Value**: Your Google Gemini API key
     - **Environment**: Production, Preview, Development

3. **Deploy Settings**
   - **Framework Preset**: Other
   - **Root Directory**: Leave empty (uses root)
   - **Build Command**: Leave empty (no build step)
   - **Output Directory**: Leave empty
   - **Install Command**: `npm run install:all`

4. **Deploy**
   - Click "Deploy"
   - Wait for the deployment to complete
   - Your app will be available at `https://your-project-name.vercel.app`

## Step 3: Verify Deployment

1. **Test the Application**
   - Visit your deployed URL
   - Try testing a website (e.g., `https://github.com`)
   - Verify all features work correctly

2. **Check API Endpoints**
   - Test the API endpoints directly
   - Ensure CORS is working properly
   - Verify environment variables are loaded

## Step 4: Custom Domain (Optional)

1. **Add Custom Domain**
   - In Vercel dashboard, go to "Domains"
   - Add your custom domain
   - Follow the DNS configuration instructions

2. **SSL Certificate**
   - Vercel automatically provides SSL certificates
   - Your site will be available at `https://yourdomain.com`

## Troubleshooting Deployment

### Common Issues

1. **Build Failures**
   - Check the build logs in Vercel dashboard
   - Ensure all dependencies are in package.json
   - Verify Node.js version compatibility

2. **Environment Variables Not Loading**
   - Double-check variable names and values
   - Ensure variables are added to all environments
   - Redeploy after adding variables

3. **API Routes Not Working**
   - Check vercel.json configuration
   - Verify route patterns match your API structure
   - Test API endpoints individually

4. **CORS Issues**
   - Update CORS configuration in backend
   - Add your Vercel domain to allowed origins
   - Check browser console for CORS errors

### Debugging Steps

1. **Check Vercel Logs**
   - Go to "Functions" tab in Vercel dashboard
   - Check function logs for errors
   - Look for environment variable issues

2. **Test Locally with Production Settings**
   ```bash
   # Set production environment
   export NODE_ENV=production
   export GEMINI_API_KEY=your_key_here
   
   # Start the application
   npm start
   ```

3. **Verify File Structure**
   - Ensure all files are committed to Git
   - Check that .gitignore is not excluding necessary files
   - Verify vercel.json is in the root directory

## Performance Optimization

1. **Enable Caching**
   - Vercel automatically caches static assets
   - API responses can be cached with appropriate headers

2. **Monitor Performance**
   - Use Vercel Analytics to monitor performance
   - Check Core Web Vitals
   - Optimize based on real user metrics

3. **Scale as Needed**
   - Vercel automatically scales based on traffic
   - Monitor usage in the dashboard
   - Upgrade plan if needed

## Security Considerations

1. **API Key Security**
   - Never commit API keys to Git
   - Use Vercel environment variables
   - Rotate keys regularly

2. **Rate Limiting**
   - Consider implementing rate limiting
   - Monitor API usage
   - Set appropriate limits

3. **Input Validation**
   - Validate all user inputs
   - Sanitize data before processing
   - Implement proper error handling

## Maintenance

1. **Regular Updates**
   - Keep dependencies updated
   - Monitor security advisories
   - Test after updates

2. **Monitoring**
   - Set up error tracking
   - Monitor API usage
   - Check performance metrics

3. **Backup**
   - Regular database backups (if using database)
   - Version control for all code changes
   - Document configuration changes

## Support

If you encounter issues during deployment:

1. Check Vercel documentation
2. Review the troubleshooting section
3. Check GitHub issues
4. Contact support if needed

---

**Happy Deploying! 🎉**
