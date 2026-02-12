# Expense Tracker

A clean, professional multi-user expense tracking application built with React, TypeScript, and Supabase.

## Features

### Phase 1 (Current) ✅
- User authentication (Sign up, Sign in, Sign out)
- Protected routes
- Clean, professional UI with Tailwind CSS
- Dashboard with summary cards
- User profile management
- Settings page

### Phase 2 (Coming Soon)
- Transaction management (CRUD)
- Category management
- Transaction filtering and search
- Form validation with Zod

### Phase 3 (Planned)
- Budget management
- Income tracking
- Recurring transactions
- Reports and analytics
- Data export (CSV)

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Backend**: Supabase (PostgreSQL + Auth)
- **State Management**: React Context API
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account (free tier works)

### 1. Clone and Install

```bash
cd expense-tracker
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Project Settings > API
3. Copy your project URL and anon key
4. Run the database migration (see Database Setup below)

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Database Setup

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy the contents of `database/schema.sql`
4. Run the SQL script to create tables and policies

### 5. Run the Application

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Project Structure

```
expense-tracker/
├── src/
│   ├── components/
│   │   └── layout/          # Layout components (Sidebar, TopBar, Layout)
│   ├── hooks/               # Custom React hooks (useAuth)
│   ├── lib/                 # Utilities and configurations
│   │   ├── supabase.ts     # Supabase client
│   │   └── utils.ts        # Helper functions
│   ├── pages/              # Page components
│   │   ├── auth/           # Authentication pages
│   │   ├── Dashboard.tsx
│   │   ├── Transactions.tsx
│   │   ├── Categories.tsx
│   │   ├── Budgets.tsx
│   │   ├── Recurring.tsx
│   │   ├── Reports.tsx
│   │   └── Settings.tsx
│   ├── types/              # TypeScript type definitions
│   ├── App.tsx             # Main app component with routing
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── database/
│   └── schema.sql          # Database schema and RLS policies
├── .env.example            # Environment variables template
├── package.json
├── tailwind.config.js
└── README.md
```

## Design Philosophy

This application follows a **simple yet professional** design approach:

- **Clean layouts** with ample white space
- **Minimal color palette** - Primary blue, neutrals, and semantic colors
- **Consistent spacing** using a defined scale
- **Professional typography** with Inter font
- **Subtle interactions** - No heavy animations or gradients
- **Accessibility first** - Proper contrast, semantic HTML, keyboard navigation

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Database Schema

The application uses the following main tables:

- **profiles** - User profile information
- **categories** - Transaction categories
- **transactions** - Income and expense records
- **recurring_templates** - Recurring transaction templates
- **budgets** - Budget limits per category

All tables have Row Level Security (RLS) enabled to ensure users can only access their own data.

## Contributing

This is a personal project, but suggestions and feedback are welcome!

## License

MIT License - feel free to use this project for learning or personal use.

## Support

For issues or questions, please create an issue in the repository.

---

**Note**: This is Phase 1 of the project. More features will be added in upcoming phases.
