# Batum Technology — Setup Guide

## Prerequisites

- Node.js 18+ (https://nodejs.org)
- PostgreSQL 15+ (https://postgresql.org) or use Supabase/Neon (free cloud PostgreSQL)
- Git

## Step 1: Install Dependencies

```bash
cd batumaccess
npm install
```

## Step 2: Configure Environment Variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

### Minimum required values:

```env
# PostgreSQL connection string
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/batum_tech"

# Generate a random secret: openssl rand -base64 32
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-generated-secret"

# Admin account (used in seed script)
ADMIN_EMAIL="admin@batumtechnology.com"
ADMIN_PASSWORD="Admin@Batum2024"

# Email - use your Gmail App Password or SMTP service
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your@gmail.com"
SMTP_PASS="your-app-password"
ADMIN_EMAIL_TO="sales@yourcompany.com"
```

## Step 3: Set Up Database

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database (creates tables)
npm run db:push

# Seed initial data (creates admin user + sample products)
npm run db:seed
```

## Step 4: Run Development Server

```bash
npm run dev
```

Open http://localhost:3000

## Step 5: Access Admin Panel

Go to http://localhost:3000/admin/login

Use the credentials you set in `ADMIN_EMAIL` and `ADMIN_PASSWORD`.

---

## Production Deployment (Vercel)

1. Push to GitHub
2. Connect repo to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

For database, use:
- **Supabase** (free tier): https://supabase.com
- **Neon** (serverless): https://neon.tech
- **Railway**: https://railway.app

### Recommended Vercel env vars:
```
DATABASE_URL=        # From your cloud PostgreSQL provider
NEXTAUTH_URL=        # https://your-domain.vercel.app
NEXTAUTH_SECRET=     # Random 32-byte base64 string
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
ADMIN_EMAIL_TO=
NEXT_PUBLIC_APP_URL= # https://your-domain.vercel.app
```

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Homepage
│   ├── products/
│   │   ├── page.tsx          # Product catalog with filters
│   │   └── [slug]/page.tsx   # Product detail page
│   ├── about/page.tsx        # About us
│   ├── contact/page.tsx      # Contact form
│   ├── inquiry/page.tsx      # Inquiry cart page
│   ├── admin/
│   │   ├── page.tsx          # Admin dashboard
│   │   ├── products/         # Product management
│   │   ├── categories/       # Category management
│   │   └── inquiries/        # Inquiry management
│   └── api/
│       ├── products/         # Product API
│       ├── categories/       # Category API
│       ├── inquiries/        # Inquiry submission API
│       └── admin/            # Protected admin APIs
├── components/
│   ├── layout/               # Header, Footer
│   ├── home/                 # Homepage sections
│   ├── products/             # Product components
│   ├── inquiry/              # Inquiry cart & modal
│   ├── admin/                # Admin nav
│   └── ui/                   # Reusable UI components
├── lib/
│   ├── prisma.ts             # Database client
│   ├── auth.ts               # NextAuth config
│   ├── email.ts              # Email sender
│   └── utils.ts              # Utilities
└── store/
    └── inquiryStore.ts       # Zustand inquiry cart state
```

## Key Features Implemented

✅ Homepage with hero, category showcase, featured products, why-us, CTA
✅ Product catalog with multi-level category filter, brand filter, price range
✅ Infinite scroll loading (react-intersection-observer)
✅ Real-time search by name/model
✅ Sort by: newest, popular, price asc/desc
✅ Product detail with image gallery, specs table, YouTube video embed
✅ Lightbox for image zoom
✅ Breadcrumb navigation
✅ Related products recommendations
✅ Inquiry cart (persisted in localStorage via Zustand)
✅ Inquiry form with validation (react-hook-form + zod)
✅ Email notification on inquiry submission
✅ Admin login (NextAuth.js credentials)
✅ Admin dashboard with stats
✅ Admin product list with status toggle
✅ Admin inquiry management with status updates
✅ Category tree view
✅ ISR with 60s revalidation on product pages
✅ API response caching headers
✅ Database indexes on all filtered fields
✅ Mobile-responsive design throughout
✅ SEO metadata on all pages
```
