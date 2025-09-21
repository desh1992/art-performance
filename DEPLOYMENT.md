# 🚀 Deploy to Netlify

This guide will help you deploy the Kaiulani Performance Coaching website to Netlify.

## 📋 Prerequisites

1. **GitHub Account** - Your code should be in a GitHub repository
2. **Netlify Account** - Sign up at [netlify.com](https://netlify.com)
3. **Node.js 18+** - For local testing

## 🔧 Configuration Files

The following files have been configured for Netlify deployment:

- `netlify.toml` - Netlify configuration
- `next.config.js` - Next.js static export configuration
- `package.json` - Build scripts

## 🚀 Deployment Steps

### Method 1: Deploy from GitHub (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for Netlify deployment"
   git push origin main
   ```

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Choose "GitHub" and authorize
   - Select your repository

3. **Configure Build Settings**
   - **Build command**: `npm run build`
   - **Publish directory**: `out`
   - **Node version**: `18`

4. **Deploy**
   - Click "Deploy site"
   - Wait for build to complete
   - Your site will be live at `https://your-site-name.netlify.app`

### Method 2: Manual Deploy

1. **Build the site**
   ```bash
   npm run build
   ```

2. **Upload to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `out` folder to the deploy area
   - Your site will be live immediately

## ⚙️ Build Configuration

### Netlify Settings
- **Build command**: `npm run build`
- **Publish directory**: `out`
- **Node version**: `18`

### Environment Variables
No environment variables are required for this static site.

## 🔍 Testing the Deployment

After deployment, test these features:

1. **Navigation** - All links work correctly
2. **Calendar** - Date selection and time slots
3. **Responsive Design** - Works on mobile and desktop
4. **Animations** - Aurora background and text effects
5. **Email Integration** - Booking form generates correct email

## 🛠️ Troubleshooting

### Build Fails
- Check Node.js version is 18+
- Ensure all dependencies are in `package.json`
- Check for TypeScript errors

### Site Not Loading
- Verify `publish` directory is set to `out`
- Check build logs in Netlify dashboard
- Ensure `netlify.toml` is in root directory

### Calendar Issues
- Check browser console for errors
- Verify timezone handling works correctly
- Test date selection functionality

## 📱 Custom Domain (Optional)

1. **Add Custom Domain**
   - Go to Site settings → Domain management
   - Add your custom domain
   - Follow DNS configuration instructions

2. **SSL Certificate**
   - Netlify provides free SSL certificates
   - Automatically enabled for custom domains

## 🔄 Continuous Deployment

Once connected to GitHub:
- Every push to `main` branch triggers automatic deployment
- Preview deployments for pull requests
- Rollback to previous versions if needed

## 📊 Performance

The site is optimized for:
- **Fast loading** - Static export with optimized assets
- **SEO friendly** - Proper meta tags and structure
- **Mobile responsive** - Works on all devices
- **Accessibility** - WCAG compliant design

## 🎯 Final Checklist

- [ ] Code pushed to GitHub
- [ ] Netlify site created and connected
- [ ] Build settings configured correctly
- [ ] Site loads without errors
- [ ] Calendar functionality works
- [ ] All animations display correctly
- [ ] Email booking works
- [ ] Mobile responsive design
- [ ] Custom domain configured (if desired)

## 🆘 Support

If you encounter issues:
1. Check Netlify build logs
2. Test locally with `npm run build`
3. Verify all configuration files are present
4. Check browser console for errors

---

**Your Kaiulani Performance Coaching website is now live! 🎉**
