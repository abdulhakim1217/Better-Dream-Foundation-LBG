-- Comprehensive database schema for Better Dream Foundation
-- This script creates all necessary tables for the admin system

-- =============================================
-- EXECUTIVES/TEAM MEMBERS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS public.executives (
  id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name character varying NOT NULL,
  position character varying NOT NULL,
  bio text,
  image_url character varying,
  email character varying,
  phone character varying,
  linkedin_url character varying,
  twitter_url character varying,
  order_index integer DEFAULT 0,
  is_active boolean DEFAULT true,
  is_leadership boolean DEFAULT false, -- true for main leadership, false for executives
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()),
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- =============================================
-- ENHANCED NEWS TABLE (if not exists)
-- =============================================
CREATE TABLE IF NOT EXISTS public.news (
  id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title character varying NOT NULL,
  excerpt character varying NOT NULL,
  content text NOT NULL,
  category character varying NOT NULL,
  image_url character varying,
  featured boolean DEFAULT false,
  published boolean DEFAULT true,
  author_id bigint REFERENCES public.executives(id),
  tags text[], -- Array of tags
  meta_description character varying,
  slug character varying UNIQUE,
  view_count integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()),
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()),
  published_at timestamp with time zone
);

-- =============================================
-- BLOGS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS public.blogs (
  id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title character varying NOT NULL,
  excerpt character varying NOT NULL,
  content text NOT NULL,
  category character varying NOT NULL,
  image_url character varying,
  featured boolean DEFAULT false,
  published boolean DEFAULT true,
  author_id bigint REFERENCES public.executives(id),
  tags text[], -- Array of tags
  meta_description character varying,
  slug character varying UNIQUE,
  view_count integer DEFAULT 0,
  reading_time integer, -- estimated reading time in minutes
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()),
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()),
  published_at timestamp with time zone
);

-- =============================================
-- REPORTS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS public.reports (
  id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title character varying NOT NULL,
  description text,
  report_type character varying NOT NULL, -- 'annual', 'quarterly', 'project', 'financial'
  year integer NOT NULL,
  quarter integer, -- for quarterly reports
  file_url character varying NOT NULL,
  file_size bigint, -- file size in bytes
  file_type character varying, -- 'pdf', 'doc', etc.
  cover_image_url character varying,
  download_count integer DEFAULT 0,
  is_featured boolean DEFAULT false,
  is_public boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()),
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- =============================================
-- PROJECTS TABLE (Enhanced)
-- =============================================
CREATE TABLE IF NOT EXISTS public.projects (
  id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title character varying NOT NULL,
  description text NOT NULL,
  short_description character varying,
  category character varying NOT NULL,
  status character varying DEFAULT 'active', -- 'active', 'completed', 'paused', 'planned'
  start_date date,
  end_date date,
  budget decimal(15,2),
  location character varying,
  beneficiaries integer,
  impact_description text,
  image_url character varying,
  gallery_images text[], -- Array of image URLs
  project_manager_id bigint REFERENCES public.executives(id),
  is_featured boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()),
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- =============================================
-- ADMIN USERS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS public.admin_users (
  id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  email character varying UNIQUE NOT NULL,
  password_hash character varying NOT NULL,
  full_name character varying NOT NULL,
  role character varying DEFAULT 'admin', -- 'super_admin', 'admin', 'editor'
  is_active boolean DEFAULT true,
  last_login timestamp with time zone,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()),
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- =============================================
-- MEDIA/UPLOADS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS public.media (
  id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  filename character varying NOT NULL,
  original_filename character varying NOT NULL,
  file_path character varying NOT NULL,
  file_size bigint NOT NULL,
  mime_type character varying NOT NULL,
  alt_text character varying,
  uploaded_by bigint REFERENCES public.admin_users(id),
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- =============================================
-- INDEXES FOR PERFORMANCE
-- =============================================

-- Executives indexes
CREATE INDEX IF NOT EXISTS executives_position_idx ON public.executives(position);
CREATE INDEX IF NOT EXISTS executives_is_active_idx ON public.executives(is_active);
CREATE INDEX IF NOT EXISTS executives_is_leadership_idx ON public.executives(is_leadership);
CREATE INDEX IF NOT EXISTS executives_order_idx ON public.executives(order_index);

-- News indexes
CREATE INDEX IF NOT EXISTS news_published_idx ON public.news(published);
CREATE INDEX IF NOT EXISTS news_featured_idx ON public.news(featured);
CREATE INDEX IF NOT EXISTS news_category_idx ON public.news(category);
CREATE INDEX IF NOT EXISTS news_created_at_idx ON public.news(created_at DESC);
CREATE INDEX IF NOT EXISTS news_slug_idx ON public.news(slug);

-- Blogs indexes
CREATE INDEX IF NOT EXISTS blogs_published_idx ON public.blogs(published);
CREATE INDEX IF NOT EXISTS blogs_featured_idx ON public.blogs(featured);
CREATE INDEX IF NOT EXISTS blogs_category_idx ON public.blogs(category);
CREATE INDEX IF NOT EXISTS blogs_created_at_idx ON public.blogs(created_at DESC);
CREATE INDEX IF NOT EXISTS blogs_slug_idx ON public.blogs(slug);

-- Reports indexes
CREATE INDEX IF NOT EXISTS reports_type_idx ON public.reports(report_type);
CREATE INDEX IF NOT EXISTS reports_year_idx ON public.reports(year);
CREATE INDEX IF NOT EXISTS reports_public_idx ON public.reports(is_public);
CREATE INDEX IF NOT EXISTS reports_featured_idx ON public.reports(is_featured);

-- Projects indexes
CREATE INDEX IF NOT EXISTS projects_status_idx ON public.projects(status);
CREATE INDEX IF NOT EXISTS projects_category_idx ON public.projects(category);
CREATE INDEX IF NOT EXISTS projects_featured_idx ON public.projects(is_featured);
CREATE INDEX IF NOT EXISTS projects_start_date_idx ON public.projects(start_date);

-- Media indexes
CREATE INDEX IF NOT EXISTS media_mime_type_idx ON public.media(mime_type);
CREATE INDEX IF NOT EXISTS media_created_at_idx ON public.media(created_at DESC);

-- =============================================
-- ROW LEVEL SECURITY POLICIES
-- =============================================

-- Enable RLS on all tables
ALTER TABLE public.executives ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;

-- Public read policies for published content
CREATE POLICY "Public can read active executives" ON public.executives
  FOR SELECT USING (is_active = true);

CREATE POLICY "Public can read published news" ON public.news
  FOR SELECT USING (published = true);

CREATE POLICY "Public can read published blogs" ON public.blogs
  FOR SELECT USING (published = true);

CREATE POLICY "Public can read public reports" ON public.reports
  FOR SELECT USING (is_public = true);

CREATE POLICY "Public can read projects" ON public.projects
  FOR SELECT USING (true);

CREATE POLICY "Public can read media" ON public.media
  FOR SELECT USING (true);

-- Service role policies (for admin operations)
CREATE POLICY "Service role can manage executives" ON public.executives
  USING (true) WITH CHECK (true);

CREATE POLICY "Service role can manage news" ON public.news
  USING (true) WITH CHECK (true);

CREATE POLICY "Service role can manage blogs" ON public.blogs
  USING (true) WITH CHECK (true);

CREATE POLICY "Service role can manage reports" ON public.reports
  USING (true) WITH CHECK (true);

CREATE POLICY "Service role can manage projects" ON public.projects
  USING (true) WITH CHECK (true);

CREATE POLICY "Service role can manage admin users" ON public.admin_users
  USING (true) WITH CHECK (true);

CREATE POLICY "Service role can manage media" ON public.media
  USING (true) WITH CHECK (true);

-- =============================================
-- SAMPLE DATA
-- =============================================

-- Insert sample executives
INSERT INTO public.executives (name, position, bio, is_leadership, order_index) VALUES
('Shaibu Mohammed', 'Chief Executive Officer', 'Visionary leader with over 10 years of experience in community development and social impact initiatives across Ghana.', true, 1),
('David Mensah', 'Project Director', 'Experienced project manager specializing in sustainable development programs and community engagement.', false, 2),
('Esther Awudu', 'Regional Coordinator', 'Dedicated coordinator with expertise in regional program implementation and stakeholder management.', false, 3)
ON CONFLICT DO NOTHING;

-- Insert sample news
INSERT INTO public.news (title, excerpt, content, category, featured, published, published_at, slug) VALUES
('Better Dream Foundation Ghana calls for investigation into Kantamato fire outbreak', 
 'Following the devastating fire at Kantamato Market, we join calls for a thorough investigation and support for affected traders and their families.',
 'The Better Dream Foundation Ghana has issued a statement calling for a comprehensive investigation into the recent fire outbreak at Kantamato Market. The foundation expresses deep concern for the affected traders and their families, and pledges support for recovery efforts. This tragic incident highlights the need for improved safety measures and emergency preparedness in our markets.',
 'Community',
 true,
 true,
 NOW(),
 'kantamato-fire-investigation'),
('Annual Youth Leadership Conference Empowers 200+ Young Leaders',
 'Our annual conference brought together young leaders from across Ghana for skills development, networking, and community action planning.',
 'The Better Dream Foundation Ghana successfully hosted its Annual Youth Leadership Conference, bringing together over 200 young leaders from across the country. The three-day event featured workshops on leadership skills, community development, and social entrepreneurship. Participants engaged in networking sessions and developed action plans for their communities.',
 'Education',
 true,
 true,
 NOW() - INTERVAL '15 days',
 'youth-leadership-conference-2024')
ON CONFLICT (slug) DO NOTHING;

-- Insert sample reports
INSERT INTO public.reports (title, description, report_type, year, file_url, is_featured, is_public) VALUES
('Annual Report 2023', 'Comprehensive overview of our activities, impact, and financial performance in 2023.', 'annual', 2023, '/reports/annual-report-2023.pdf', true, true),
('Q3 2024 Impact Report', 'Quarterly report highlighting our key achievements and community impact in Q3 2024.', 'quarterly', 2024, '/reports/q3-2024-impact.pdf', false, true)
ON CONFLICT DO NOTHING;

-- =============================================
-- FUNCTIONS FOR AUTOMATIC SLUG GENERATION
-- =============================================

-- Function to generate slug from title
CREATE OR REPLACE FUNCTION generate_slug(title TEXT)
RETURNS TEXT AS $$
BEGIN
  RETURN lower(regexp_replace(regexp_replace(title, '[^a-zA-Z0-9\s]', '', 'g'), '\s+', '-', 'g'));
END;
$$ LANGUAGE plpgsql;

-- Trigger function to auto-generate slug for news
CREATE OR REPLACE FUNCTION auto_generate_news_slug()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.slug IS NULL OR NEW.slug = '' THEN
    NEW.slug := generate_slug(NEW.title);
    -- Ensure uniqueness
    WHILE EXISTS (SELECT 1 FROM news WHERE slug = NEW.slug AND id != COALESCE(NEW.id, 0)) LOOP
      NEW.slug := NEW.slug || '-' || extract(epoch from now())::int;
    END LOOP;
  END IF;
  NEW.updated_at := NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger function to auto-generate slug for blogs
CREATE OR REPLACE FUNCTION auto_generate_blog_slug()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.slug IS NULL OR NEW.slug = '' THEN
    NEW.slug := generate_slug(NEW.title);
    -- Ensure uniqueness
    WHILE EXISTS (SELECT 1 FROM blogs WHERE slug = NEW.slug AND id != COALESCE(NEW.id, 0)) LOOP
      NEW.slug := NEW.slug || '-' || extract(epoch from now())::int;
    END LOOP;
  END IF;
  NEW.updated_at := NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers
DROP TRIGGER IF EXISTS news_auto_slug ON public.news;
CREATE TRIGGER news_auto_slug
  BEFORE INSERT OR UPDATE ON public.news
  FOR EACH ROW EXECUTE FUNCTION auto_generate_news_slug();

DROP TRIGGER IF EXISTS blogs_auto_slug ON public.blogs;
CREATE TRIGGER blogs_auto_slug
  BEFORE INSERT OR UPDATE ON public.blogs
  FOR EACH ROW EXECUTE FUNCTION auto_generate_blog_slug();

-- Update timestamp triggers
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply update triggers to all tables
DROP TRIGGER IF EXISTS update_executives_updated_at ON public.executives;
CREATE TRIGGER update_executives_updated_at
  BEFORE UPDATE ON public.executives
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_reports_updated_at ON public.reports;
CREATE TRIGGER update_reports_updated_at
  BEFORE UPDATE ON public.reports
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_projects_updated_at ON public.projects;
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_admin_users_updated_at ON public.admin_users;
CREATE TRIGGER update_admin_users_updated_at
  BEFORE UPDATE ON public.admin_users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();