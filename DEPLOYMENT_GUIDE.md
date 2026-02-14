# 🚀 DEPLOYMENT GUIDE - PosBlockCrypto

Complete step-by-step guide to deploy posblockcrypto.com to production.

## 📋 Pre-Deployment Checklist

- [ ] Logo file added to `public/logo.png`
- [ ] Favicon added to `public/favicon.ico`
- [ ] Environment variables configured
- [ ] Stripe account set up (live mode)
- [ ] Domain name purchased and configured
- [ ] SSL certificate ready (handled by Vercel automatically)

---

## 🎯 STEP-BY-STEP DEPLOYMENT

### Step 1: Local Testing

First, ensure everything works locally:

```bash
# Install dependencies
npm install

# Generate Prisma Client
npm run prisma:generate

# Initialize database
npm run prisma:push

# Seed admin user
npm run prisma:seed

# Start development server
npm run dev
```

Visit `http://localhost:3000` and test:
- ✅ All pages load correctly
- ✅ Login with admin credentials works
- ✅ User registration works
- ✅ Pricing page displays correctly
- ✅ Language switcher works
- ✅ Dashboard access works

### Step 2: Prepare Production Database

#### Option A: PostgreSQL (Recommended for Production)

1. **Create a PostgreSQL database:**
   - Use Railway.app (Free tier available)
   - Or Supabase (Free tier available)
   - Or Neon.tech (Generous free tier)

2. **Update `prisma/schema.prisma`:**

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

3. **Get connection string:**
```
postgresql://user:password@host:5432/database?sslmode=require
```

4. **Run migrations:**
```bash
npx prisma migrate dev --name init
npx prisma generate
```

#### Option B: PlanetScale (MySQL)

1. Create account at planetscale.com
2. Create database
3. Get connection string
4. Update schema.prisma provider to "mysql"

### Step 3: Configure Stripe for Production

1. **Get Live API Keys:**
   - Go to https://dashboard.stripe.com
   - Switch to "Live mode" (toggle in sidebar)
   - Go to Developers → API keys
   - Copy "Publishable key" and "Secret key"

2. **Create Products in Stripe:**

```bash
# Using Stripe CLI (optional but recommended)
stripe products create --name="Starter Plan" --description="Basic blockchain staking"
stripe prices create --product=prod_xxx --unit-amount=1900 --currency=usd --recurring[interval]=month

stripe products create --name="Pro Plan" --description="Professional blockchain staking"
stripe prices create --product=prod_xxx --unit-amount=4900 --currency=usd --recurring[interval]=month

stripe products create --name="Enterprise Plan" --description="Enterprise blockchain solutions"
stripe prices create --product=prod_xxx --unit-amount=9900 --currency=usd --recurring[interval]=month
```

3. **Setup Webhook Endpoint:**
   - In Stripe Dashboard: Developers → Webhooks
   - Add endpoint: `https://posblockcrypto.com/api/webhook`
   - Select events:
     - `checkout.session.completed`
     - `customer.subscription.deleted`
   - Copy webhook signing secret

### Step 4: Deploy to Vercel

1. **Push to GitHub:**

```bash
# Initialize git if not done
git init
git add .
git commit -m "Initial commit - PosBlockCrypto"

# Create GitHub repository and push
git remote add origin https://github.com/yourusername/posblockcrypto.git
git branch -M main
git push -u origin main
```

2. **Deploy on Vercel:**
   - Go to https://vercel.com
   - Click "New Project"
   - Import from GitHub
   - Select `posblockcrypto` repository
   - Framework Preset: Next.js (auto-detected)

3. **Add Environment Variables:**

Click "Environment Variables" and add:

```env
DATABASE_URL=postgresql://user:password@host:5432/database?sslmode=require
NEXTAUTH_SECRET=YOUR_GENERATED_SECRET_HERE
NEXTAUTH_URL=https://posblockcrypto.com
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxxxxxxxxxx
STRIPE_SECRET_KEY=sk_live_xxxxxxxxxxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxx
NEXT_PUBLIC_APP_URL=https://posblockcrypto.com
```

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

4. **Deploy:**
   - Click "Deploy"
   - Wait for build to complete (2-3 minutes)
   - Vercel will provide a URL: `posblockcrypto.vercel.app`

### Step 5: Configure Custom Domain

1. **In Vercel:**
   - Go to Project Settings → Domains
   - Add `posblockcrypto.com`
   - Vercel will provide DNS records

2. **In Your Domain Registrar:**
   - Add A record: `76.76.21.21`
   - Add CNAME record: `cname.vercel-dns.com`
   - Or use nameservers (recommended):
     - `ns1.vercel-dns.com`
     - `ns2.vercel-dns.com`

3. **Wait for DNS Propagation:**
   - Usually 5-30 minutes
   - Check status: `https://dnschecker.org`

4. **SSL Certificate:**
   - Vercel automatically provisions SSL
   - Certificate renews automatically

### Step 6: Initialize Production Database

Option 1: Using Prisma Studio
```bash
# Set DATABASE_URL in .env to production
npx prisma studio
# Manually create admin user with hashed password
```

Option 2: Deploy seed script
```bash
# Run seed on production
npm run prisma:seed
```

Option 3: Create admin via SQL
```sql
INSERT INTO User (id, name, email, password, role, createdAt)
VALUES (
  'admin-id-here',
  'Admin User',
  'admin@posblockcrypto.com',
  '$2b$10$hashedpasswordhere',
  'ADMIN',
  datetime('now')
);
```

Use this to hash password:
```bash
node -e "const bcrypt = require('bcrypt'); bcrypt.hash('@Abc123456', 10, (e,h) => console.log(h));"
```

### Step 7: Post-Deployment Testing

Test everything in production:

1. **Homepage:**
   - [ ] Loads correctly
   - [ ] All sections visible
   - [ ] Animations working
   - [ ] Language switcher works

2. **Authentication:**
   - [ ] Login with admin works
   - [ ] Sign up creates new user
   - [ ] Logout works
   - [ ] Protected routes redirect properly

3. **Pricing & Payments:**
   - [ ] Pricing page loads
   - [ ] Stripe checkout opens
   - [ ] Test payment with live card
   - [ ] Redirect to dashboard works
   - [ ] Subscription appears in database

4. **Dashboards:**
   - [ ] User dashboard shows profile
   - [ ] Admin dashboard accessible (admin only)
   - [ ] User management works
   - [ ] Subscription list displays

5. **Internationalization:**
   - [ ] All 20 languages available
   - [ ] Translations display correctly
   - [ ] Language changes persist

### Step 8: Configure Monitoring

1. **Vercel Analytics:**
   - Enable in Project Settings
   - Free tier: 100k events/month

2. **Sentry (Error Tracking):**

```bash
npm install @sentry/nextjs
npx @sentry/wizard -i nextjs
```

Add to `.env`:
```env
NEXT_PUBLIC_SENTRY_DSN=your-sentry-dsn
```

3. **Stripe Dashboard:**
   - Monitor payments and subscriptions
   - Set up email notifications
   - Configure billing alerts

### Step 9: Setup Backups

1. **Database Backups:**
   - Railway: Automatic daily backups
   - Supabase: Point-in-time recovery
   - PlanetScale: Automatic backups

2. **Code Backups:**
   - GitHub repository (already done)
   - Consider GitHub Actions for automated testing

### Step 10: Performance Optimization

1. **Enable Caching:**
   - Already configured via Next.js
   - Vercel CDN automatically caches static assets

2. **Image Optimization:**
   - Add logo with proper dimensions
   - Use Next.js Image component (already done)

3. **Database Indexes:**
```sql
CREATE INDEX idx_user_email ON User(email);
CREATE INDEX idx_subscription_userId ON Subscription(userId);
CREATE INDEX idx_subscription_status ON Subscription(status);
```

---

## 🔧 Environment Variables Reference

### Development (.env)
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="dev-secret-key"
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### Production (Vercel)
```env
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="[GENERATE_NEW]"
NEXTAUTH_URL="https://posblockcrypto.com"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_live_..."
STRIPE_SECRET_KEY="sk_live_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
NEXT_PUBLIC_APP_URL="https://posblockcrypto.com"
```

---

## 🎯 Quick Deployment Commands

```bash
# 1. Prepare
npm install
npm run build

# 2. Deploy to Vercel
npx vercel
# Follow prompts

# 3. Deploy production
npx vercel --prod

# 4. Check logs
npx vercel logs [deployment-url]
```

---

## 🚨 Troubleshooting

### Build Errors

**Error: Prisma Client not generated**
```bash
npm run prisma:generate
```

**Error: Module not found**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Runtime Errors

**Database connection failed**
- Check DATABASE_URL format
- Ensure database is accessible
- Verify SSL mode is correct

**Stripe checkout not working**
- Verify API keys are live keys
- Check webhook endpoint is correct
- Ensure domain matches NEXT_PUBLIC_APP_URL

**Authentication issues**
- Verify NEXTAUTH_URL matches domain
- Check NEXTAUTH_SECRET is set
- Clear cookies and try again

### DNS Issues

**Domain not resolving**
```bash
# Check DNS propagation
nslookup posblockcrypto.com
dig posblockcrypto.com

# Flush local DNS cache (Windows)
ipconfig /flushdns

# Flush local DNS cache (Mac)
sudo dscacheutil -flushcache
```

---

## 📞 Support Resources

- **Vercel Docs:** https://vercel.com/docs
- **Next.js Docs:** https://nextjs.org/docs
- **Stripe Docs:** https://stripe.com/docs
- **Prisma Docs:** https://www.prisma.io/docs

---

## ✅ Post-Deployment Checklist

- [ ] Website accessible at posblockcrypto.com
- [ ] SSL certificate shows green padlock
- [ ] All pages load without errors
- [ ] Login/Signup functional
- [ ] Stripe payments working (test with real card)
- [ ] Admin dashboard accessible
- [ ] Email notifications configured (optional)
- [ ] Analytics tracking enabled
- [ ] Error monitoring set up
- [ ] Database backups configured
- [ ] Domain renewal reminder set

---

**🎉 Congratulations! Your website is now live!**

Visit: https://posblockcrypto.com
Admin Panel: https://posblockcrypto.com/admin

Remember to:
- Monitor Stripe dashboard for payments
- Check Vercel analytics regularly
- Update content as needed
- Keep dependencies updated

For ongoing maintenance, run monthly:
```bash
npm update
npm audit fix
```
