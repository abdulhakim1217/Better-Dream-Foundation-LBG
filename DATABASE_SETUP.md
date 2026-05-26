# Database Setup Guide

This guide will help you set up the database for the Better Dream Foundation website with Supabase.

## Prerequisites

1. **Supabase Account**: Create a free account at [supabase.com](https://supabase.com)
2. **Node.js**: Ensure you have Node.js installed
3. **Environment Variables**: Set up your environment variables

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Choose your organization
4. Enter project details:
   - Name: `better-dream-foundation`
   - Database Password: (choose a strong password)
   - Region: Choose closest to your users
5. Click "Create new project"

## Step 2: Get Your Credentials

1. Go to your project dashboard
2. Click on "Settings" → "API"
3. Copy the following values:
   - **Project URL** (anon public)
   - **Service Role Key** (secret)

## Step 3: Set Up Environment Variables

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Update `.env.local` with your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   
   # Generate a random JWT secret
   ADMIN_JWT_SECRET=your_random_jwt_secret_here
   NEXTAUTH_SECRET=your_nextauth_secret_here
   NEXTAUTH_URL=http://localhost:3000
   ```

## Step 4: Run Database Schema

1. Go to your Supabase project dashboard
2. Click on "SQL Editor"
3. Copy and paste the contents of `scripts/create-comprehensive-schema.sql`
4. Click "Run" to execute the schema

This will create all necessary tables:
- `executives` - Team member profiles
- `news` - News articles
- `blogs` - Blog posts
- `reports` - Annual and quarterly reports
- `projects` - Project information
- `volunteers` - Volunteer applications
- `admin_users` - Admin user accounts
- `media` - File upload tracking

## Step 5: Set Up Row Level Security (RLS)

The schema automatically sets up RLS policies, but verify they're working:

1. Go to "Authentication" → "Policies"
2. You should see policies for each table
3. Public tables (news, blogs, reports, projects, executives) allow public read access
4. Admin operations require service role authentication

## Step 6: Create Admin User (Optional)

If you want to create an admin user for testing:

```sql
INSERT INTO public.admin_users (email, password_hash, full_name, role)
VALUES (
  'admin@betterdreamfoundation.org',
  '$2b$10$example_hash_here', -- Use bcrypt to hash your password
  'Admin User',
  'super_admin'
);
```

## Step 7: Test the Setup

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Visit the admin panel:
   ```
   http://localhost:3000/admin/content-management
   ```

3. Test the API endpoints:
   - `GET /api/executives` - Should return empty array initially
   - `GET /api/news` - Should return sample news articles
   - `GET /api/reports` - Should return sample reports

## Step 8: File Upload Setup

1. Create upload directories:
   ```bash
   mkdir -p public/uploads/executives
   mkdir -p public/uploads/news
   mkdir -p public/uploads/blogs
   mkdir -p public/uploads/reports
   mkdir -p public/uploads/projects
   ```

2. The upload API will automatically create subdirectories as needed

## API Endpoints

### Executives
- `GET /api/executives` - Get all executives
- `POST /api/executives` - Create new executive
- `PUT /api/executives` - Update executive
- `DELETE /api/executives?id={id}` - Delete executive

### News
- `GET /api/news` - Get all news articles
- `POST /api/news` - Create new article
- `PUT /api/news` - Update article
- `DELETE /api/news?id={id}` - Delete article

### Blogs
- `GET /api/blogs` - Get all blog posts
- `POST /api/blogs` - Create new blog post
- `PUT /api/blogs` - Update blog post
- `DELETE /api/blogs?id={id}` - Delete blog post

### Reports
- `GET /api/reports` - Get all reports
- `POST /api/reports` - Create new report
- `PUT /api/reports` - Update report
- `DELETE /api/reports?id={id}` - Delete report

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create new project
- `PUT /api/projects` - Update project
- `DELETE /api/projects?id={id}` - Delete project

### File Upload
- `POST /api/upload` - Upload file
- `GET /api/upload` - Get uploaded files
- `DELETE /api/upload?id={id}` - Delete uploaded file

## Troubleshooting

### Common Issues

1. **"supabaseUrl is required" error**:
   - Check that `NEXT_PUBLIC_SUPABASE_URL` is set in `.env.local`
   - Restart your development server after adding environment variables

2. **Permission denied errors**:
   - Verify RLS policies are set up correctly
   - Check that you're using the service role key for admin operations

3. **File upload errors**:
   - Ensure upload directories exist and are writable
   - Check file size and type restrictions in the upload API

4. **Database connection issues**:
   - Verify your Supabase project is active
   - Check that your credentials are correct
   - Ensure your IP is not blocked by Supabase

### Getting Help

1. Check the Supabase documentation: [supabase.com/docs](https://supabase.com/docs)
2. Review the API logs in your Supabase dashboard
3. Check the browser console for client-side errors
4. Review the Next.js server logs for API errors

## Production Deployment

When deploying to production:

1. Update environment variables on your hosting platform
2. Set `NEXTAUTH_URL` to your production domain
3. Configure proper CORS settings in Supabase
4. Set up proper backup and monitoring
5. Consider implementing proper authentication middleware
6. Set up SSL certificates for secure file uploads

## Security Considerations

1. **Never expose service role keys** in client-side code
2. **Use RLS policies** to control data access
3. **Validate all inputs** on both client and server side
4. **Implement proper authentication** for admin routes
5. **Use HTTPS** in production
6. **Regular backups** of your database
7. **Monitor API usage** and set up alerts

## Sample Data

The schema includes sample data for testing:
- Sample executives (CEO, Project Director, Regional Coordinator)
- Sample news articles
- Sample reports

You can modify or remove this data as needed for your production setup.