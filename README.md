# FinTrack - Personal Finance Dashboard

A modern, full-stack SaaS application for tracking personal expenses with beautiful UI and powerful features.

## 🚀 Features

- **Authentication**: Email/password and Google OAuth login
- **Expense Tracking**: Add, view, and delete expenses with categories
- **Category Management**: Create custom categories with emoji icons
- **Dashboard**: Overview with spending statistics and trends
- **Modern UI**: Glassmorphism design with gradient accents
- **Real-time Updates**: React Query for optimistic UI updates
- **Type-Safe**: Full TypeScript implementation
- **Secure**: Row Level Security (RLS) with Supabase

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS, Shadcn UI
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **State Management**: TanStack React Query
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js 18+ and npm
- A Supabase account (free tier works)

## 🔧 Setup Instructions

### 1. Clone and Install

```bash
cd /Users/fma082/Desktop/Antigravity/Fintrack
npm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be ready
3. Go to Project Settings > API
4. Copy your project URL and anon/public key

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp env.example .env.local
```

Edit `.env.local` and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_CURRENCY_API_KEY=your-currency-api-key (optional)
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Set Up Database Schema

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Open the file `supabase/schema.sql` from this project
4. Copy the entire contents and paste into the SQL Editor
5. Click "Run" to execute the schema

This will create:
- Categories table
- Subcategories table
- Expenses table
- Rules table (for future automation)
- All necessary Row Level Security policies
- Performance indexes

### 5. Configure Authentication (Optional)

For Google OAuth:
1. Go to Authentication > Providers in Supabase
2. Enable Google provider
3. Add your OAuth credentials
4. Add `http://localhost:3000/auth/callback` to allowed redirect URLs

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📱 Usage

1. **Sign Up**: Create an account at `/register`
2. **Create Categories**: Go to Categories and add your expense categories (e.g., Food, Transport)
3. **Add Expenses**: Navigate to Expenses and start tracking your spending
4. **View Dashboard**: See your spending overview and statistics

## 📁 Project Structure

```
├── app/
│   ├── dashboard/          # Dashboard pages
│   │   ├── expenses/       # Expense management
│   │   ├── categories/     # Category management
│   │   └── page.tsx        # Dashboard overview
│   ├── login/              # Login page
│   ├── register/           # Registration page
│   └── auth/callback/      # OAuth callback
├── components/
│   ├── ui/                 # Shadcn UI components
│   ├── layout/             # Sidebar, Header
│   ├── expenses/           # Expense form & table
│   └── categories/         # Category components
├── lib/
│   ├── supabase/           # Supabase client config
│   ├── utils.ts            # Utility functions
│   └── validations.ts      # Zod schemas
├── hooks/
│   └── useExpenses.ts      # React Query hooks
├── types/
│   └── index.ts            # TypeScript types
└── supabase/
    └── schema.sql          # Database schema

```

## 🎨 Design Features

- **Glassmorphism**: Modern frosted glass effects
- **Gradients**: Purple to pink gradient accents
- **Dark Theme**: Sleek slate color palette
- **Responsive**: Mobile-first design
- **Animations**: Smooth transitions and hover effects

## 🔐 Security

- Row Level Security (RLS) ensures users can only access their own data
- Secure authentication with Supabase Auth
- Environment variables for sensitive data
- HTTPS in production (via Vercel)

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

Update your Supabase redirect URLs to include your production domain.

## 📝 Future Enhancements

- [ ] Charts and data visualization (Recharts)
- [ ] Budget goals and tracking
- [ ] Automation rules and alerts
- [ ] Currency conversion API integration
- [ ] Export data to CSV
- [ ] Mobile app (React Native)
- [ ] Bank account integration (Plaid/OpenBanking)

## 🤝 Contributing

This is a personal project, but feel free to fork and customize for your needs!

## 📄 License

MIT License - feel free to use this project for learning or personal use.

---

Built with ❤️ using Next.js and Supabase
