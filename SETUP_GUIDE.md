# Expense Tracker - Setup Guide

## Quick Start (5 minutes)

### Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Fill in:
   - **Name**: Expense Tracker
   - **Database Password**: (create a strong password - save it!)
   - **Region**: Choose closest to you
   - **Pricing Plan**: Free
4. Click "Create new project" (takes ~2 minutes)

### Step 2: Get API Credentials

1. Once your project is ready, go to **Settings** (gear icon in sidebar)
2. Click **API** in the left menu
3. Copy these two values:
   - **Project URL** (under "Project URL")
   - **anon public** key (under "Project API keys")

### Step 3: Set Up Database

1. In your Supabase project, click **SQL Editor** in the sidebar
2. Click **New Query**
3. Open the file `database/schema.sql` from this project
4. Copy ALL the SQL code
5. Paste it into the Supabase SQL Editor
6. Click **Run** (or press Ctrl+Enter)
7. You should see "Success. No rows returned" - this is correct!

### Step 4: Configure Your App

1. In the project folder, create a file named `.env`
2. Add these lines (replace with your actual values):

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### Step 5: Install and Run

```bash
npm install
npm run dev
```

Open your browser to `http://localhost:5173`

## First Time Usage

### Create Your Account

1. Click "Sign up" on the login page
2. Enter your details:
   - Full Name
   - Email
   - Password (minimum 6 characters)
3. Click "Create Account"
4. Check your email for verification (optional in development)
5. Sign in with your credentials

### Explore the App

- **Dashboard**: View your financial overview
- **Transactions**: Add income and expenses (coming in Phase 2)
- **Categories**: Manage transaction categories (coming in Phase 2)
- **Budgets**: Set spending limits (coming in Phase 3)
- **Settings**: Update your profile and preferences

## Troubleshooting

### "Missing Supabase environment variables"

**Solution**: Make sure you created the `.env` file with correct values.

### "Failed to sign up"

**Possible causes**:
1. Email already exists - try signing in instead
2. Password too short - use at least 6 characters
3. Database not set up - run the SQL schema again

### "Failed to fetch user profile"

**Solution**: 
1. Make sure you ran the complete SQL schema
2. Check that the `profiles` table exists in Supabase
3. Verify RLS policies are enabled

### Can't see the app / White screen

**Solution**:
1. Check browser console for errors (F12)
2. Make sure `npm install` completed successfully
3. Verify all dependencies are installed
4. Try `npm run dev` again

### Database errors

**Solution**:
1. Go to Supabase SQL Editor
2. Run this to check if tables exist:
```sql
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public';
```
3. You should see: profiles, categories, transactions, recurring_templates, budgets
4. If not, run the schema.sql again

## Verifying Setup

### Check Database Tables

In Supabase, go to **Table Editor**. You should see:
- ✅ profiles
- ✅ categories  
- ✅ transactions
- ✅ recurring_templates
- ✅ budgets

### Check RLS Policies

In Supabase, go to **Authentication** > **Policies**. Each table should have policies enabled.

### Test Authentication

1. Sign up with a test account
2. You should be redirected to the dashboard
3. Check Supabase **Authentication** > **Users** - your user should appear
4. Check **Table Editor** > **profiles** - your profile should be created
5. Check **Table Editor** > **categories** - default categories should be created

## Default Categories

After signing up, you'll automatically get these categories:

**Expenses:**
- 🍔 Food & Dining
- 🚗 Transportation
- 🛍️ Shopping
- 🎬 Entertainment
- 💡 Bills & Utilities
- 🏥 Healthcare
- 📦 Other Expenses

**Income:**
- 💰 Salary
- 💼 Freelance
- 📈 Investments
- 💵 Other Income

## Next Steps

Once Phase 1 is working:
- **Phase 2**: Add transactions, manage categories, filtering
- **Phase 3**: Budgets, recurring transactions, reports

## Need Help?

1. Check the main README.md for project structure
2. Review the database schema in `database/schema.sql`
3. Check Supabase logs: **Logs** > **Postgres Logs**
4. Verify environment variables are loaded correctly

## Development Tips

- Use **React DevTools** to inspect component state
- Check **Network tab** in browser DevTools for API calls
- View Supabase **Logs** for database queries
- Enable **Verbose logging** in Supabase for debugging

---

**Ready to go?** Run `npm run dev` and start tracking your expenses! 🚀
