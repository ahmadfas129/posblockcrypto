# PosBlockCrypto - Next-Generation Blockchain Staking Platform

A complete production-ready Web3 SaaS website built with Next.js 14, featuring blockchain staking, subscription management, multi-language support, and Stripe integration.

## 🚀 Features

- ✅ Modern blockchain-inspired dark theme with gold accents
- ✅ Complete authentication system (NextAuth with Credentials)
- ✅ Role-based access control (USER/ADMIN)
- ✅ Stripe Checkout integration with 3 pricing tiers
- ✅ Multi-language support (20 languages)
- ✅ Admin dashboard with user & subscription management
- ✅ User dashboard with profile & payment history
- ✅ Responsive design with glassmorphism effects
- ✅ Smooth animations with Framer Motion
- ✅ SQLite database with Prisma ORM

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **Database:** SQLite with Prisma ORM
- **Authentication:** NextAuth.js
- **Payments:** Stripe Checkout
- **Internationalization:** next-intl
- **Animations:** Framer Motion
- **Password Hashing:** bcrypt

## 📋 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## 🔧 Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Environment Variables

The `.env` file is already created with the following configuration:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-key-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your_stripe_publishable_key_here"
STRIPE_SECRET_KEY="sk_test_your_stripe_secret_key_here"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

**Important:** Update `NEXTAUTH_SECRET` and add your Stripe keys for production:
```bash
# Generate a secure secret
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### 3. Initialize Database

```bash
# Generate Prisma Client
npm run prisma:generate

# Push schema to database
npm run prisma:push

# Seed database with admin user
npm run prisma:seed
```

### 4. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see the website.

## 👤 Admin Credentials

After running the seed script, use these credentials to login as admin:

**Email:** admin@posblockcrypto.com  
**Password:** @Abc123456

## 🎨 Logo Setup

**IMPORTANT:** The logo needs to be added manually.

1. Place your logo file at: `public/logo.png`
2. For favicon, place at: `public/favicon.ico`
3. Recommended logo dimensions: 200x200px (PNG with transparent background)
4. Logo colors should match: Dark Teal (#0D3B4D) + Gold (#C6A85B)

The project currently uses a placeholder "PBC" text logo. Replace it with your actual logo in:
- `components/Navbar.tsx` (line ~64)
- `components/Footer.tsx` (line ~16)
- Login/Signup pages

Example code to update in Navbar.tsx:
```tsx
<Image 
  src="/logo.png" 
  alt="PosBlockCrypto" 
  width={40} 
  height={40}
  className="rounded-lg"
/>
```

## 📦 Project Structure

```
posblockcrypto/
├── app/
│   ├── api/                    # API routes
│   │   ├── auth/              # Authentication endpoints
│   │   ├── checkout/          # Stripe checkout
│   │   ├── subscriptions/     # Subscription management
│   │   ├── admin/             # Admin endpoints
│   │   └── webhook/           # Stripe webhooks
│   ├── [locale]/              # Internationalized pages
│   │   ├── about/
│   │   ├── admin/
│   │   ├── dashboard/
│   │   ├── login/
│   │   ├── pricing/
│   │   ├── signup/
│   │   ├── technology/
│   │   └── page.tsx           # Home page
│   └── globals.css
├── components/
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   └── SessionProvider.tsx
├── lib/
│   ├── auth.ts               # NextAuth configuration
│   ├── prisma.ts             # Prisma client
│   └── stripe.ts             # Stripe client
├── messages/                 # Translation files (20 languages)
├── prisma/
│   ├── schema.prisma         # Database schema
│   └── seed.js               # Database seeding
├── public/                   # Static assets
└── types/                    # TypeScript types
```

## 💳 Stripe Configuration

### Test Mode (Already Configured)

The project is set up with Stripe test keys. Test card numbers:

- **Success:** 4242 4242 4242 4242
- **Decline:** 4000 0000 0000 0002
- **3D Secure:** 4000 0027 6000 3184

### Pricing Plans

1. **Starter** - $19/month
2. **Pro** - $49/month (Most Popular)
3. **Enterprise** - $99/month

### Webhook Setup (Production)

1. Install Stripe CLI: https://stripe.com/docs/stripe-cli
2. Login: `stripe login`
3. Forward webhooks: `stripe listen --forward-to localhost:3000/api/webhook`
4. Copy the webhook signing secret to `.env` as `STRIPE_WEBHOOK_SECRET`

## 🌍 Supported Languages

1. English (en) - Default
2. Spanish (es)
3. French (fr)
4. German (de)
5. Italian (it)
6. Portuguese (pt)
7. Russian (ru)
8. Arabic (ar)
9. Chinese (zh)
10. Japanese (ja)
11. Korean (ko)
12. Hindi (hi)
13. Turkish (tr)
14. Dutch (nl)
15. Swedish (sv)
16. Polish (pl)
17. Indonesian (id)
18. Thai (th)
19. Vietnamese (vi)
20. Urdu (ur)

Language selector is available in the navbar.

## 🔐 Authentication & Authorization

### User Roles

- **USER:** Can access dashboard, manage subscriptions
- **ADMIN:** Full access including admin dashboard

### Protected Routes

- `/dashboard` - Requires authentication
- `/admin` - Requires ADMIN role

Middleware automatically redirects unauthorized users.

## 📱 Pages Overview

### Public Pages
- **Home (/):** Hero, features, technology overview, ecosystem, CTA
- **About (/about):** Mission, values, team, statistics
- **Technology (/technology):** Technical details, architecture, performance
- **Pricing (/pricing):** Subscription plans with Stripe integration

### Auth Pages
- **Login (/login):** User authentication
- **Signup (/signup):** User registration

### Protected Pages
- **Dashboard (/dashboard):** User profile, subscriptions, payment history
- **Admin (/admin):** User management, subscription management, revenue overview

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Environment Variables for Production

```env
DATABASE_URL="your-production-database-url"
NEXTAUTH_SECRET="your-generated-secret"
NEXTAUTH_URL="https://yourdomain.com"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_live_..."
STRIPE_SECRET_KEY="sk_live_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
NEXT_PUBLIC_APP_URL="https://yourdomain.com"
```

### Database Migration

For production, consider using PostgreSQL:

1. Update `schema.prisma` datasource to postgresql
2. Set `DATABASE_URL` to PostgreSQL connection string
3. Run migrations: `npx prisma migrate deploy`

## 🎨 Theme Customization

Colors are configured in `tailwind.config.ts`:

```typescript
colors: {
  primary: '#0A1F2E',      // Dark background
  gold: '#C6A85B',         // Gold accent
  teal: '#0D3B4D',         // Teal accent
}
```

## 📝 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run prisma:generate  # Generate Prisma Client
npm run prisma:push      # Push schema to database
npm run prisma:seed      # Seed database
```

## 🐛 Troubleshooting

### Database Issues
```bash
# Reset database
rm -f prisma/dev.db
npm run prisma:push
npm run prisma:seed
```

### Prisma Client Errors
```bash
npm run prisma:generate
```

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000
# Or use a different port
PORT=3001 npm run dev
```

## 📄 License

This project is licensed for use by the client. All rights reserved.

## 🤝 Support

For issues or questions, please contact support.

---

Built with ❤️ using Next.js 14, TailwindCSS, and modern Web3 technologies.
