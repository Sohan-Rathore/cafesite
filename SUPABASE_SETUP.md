# 🚀 Supabase Setup Instructions for Café Delight

## Step 1: Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in
3. Click **"New project"**
4. Fill in:
   - **Name**: Cafe Delight
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose closest to you
5. Click **"Create new project"**
6. Wait for project to finish setting up (~2 minutes)

---

## Step 2: Get Your API Keys

1. In your project dashboard, click **Settings** (⚙️ icon) in sidebar
2. Go to **API** section
3. Copy these values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public** key (under "Project API keys")

4. Create `.env.local` file in project root:
```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

---

## Step 3: Create Database Tables

1. In Supabase dashboard, go to **SQL Editor**
2. Click **"New query"**
3. Paste and run this SQL:

```sql
-- Create categories table
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0
);

-- Create menu_items table
CREATE TABLE menu_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  available BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create orders table
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  table_number TEXT NOT NULL,
  email TEXT,
  notes TEXT,
  items JSONB NOT NULL,
  total_amount NUMERIC(10, 2) NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Create policies for categories
CREATE POLICY "Enable read access for all users" ON categories
  FOR SELECT USING (true);

CREATE POLICY "Enable insert for authenticated users only" ON categories
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Enable update for authenticated users only" ON categories
  FOR UPDATE USING (auth.role() = 'authenticated');

-- Create policies for menu_items
CREATE POLICY "Enable read access for all users" ON menu_items
  FOR SELECT USING (true);

CREATE POLICY "Enable insert for authenticated users only" ON menu_items
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Enable update for authenticated users only" ON menu_items
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Enable delete for authenticated users only" ON menu_items
  FOR DELETE USING (auth.role() = 'authenticated');

-- Create policies for orders
CREATE POLICY "Enable insert for all users" ON orders
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable read for authenticated users only" ON orders
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Enable update for authenticated users only" ON orders
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Enable delete for authenticated users only" ON orders
  FOR DELETE USING (auth.role() = 'authenticated');
```

4. Click **"Run"** or press `Ctrl+Enter`

---

## Step 4: Set Up Storage for Images

1. Go to **Storage** in sidebar
2. Click **"New bucket"**
3. Name it: `menu-images`
4. Make it **Public**
5. Click **"Create bucket"**

6. Click on your new bucket → **Policies** tab → **New policy**
7. Create policy for public read:
   - Policy name: "Public Access"
   - Target roles: `public`
   - Allowed operations: **SELECT**
   - Click **"Review"** then **"Save policy"**

8. Create another policy for authenticated uploads:
   - Click **"New policy"** again
   - Policy name: "Authenticated Upload"
   - Target roles: `authenticated`
   - Allowed operations: **INSERT**, **UPDATE**, **DELETE**
   - Click **"Review"** then **"Save policy"**

---

## Step 5: Create Admin User

1. Go to **Authentication** → **Users** in sidebar
2. Click **"Add user"** → **"Create new user"**
3. Fill in:
   - **Email**: admin@cafedelight.com (or your email)
   - **Password**: Create a strong password
   - **Auto Confirm User**: ✅ Check this!
4. Click **"Create user"**

---

## Step 6: Add Sample Data (Optional)

Run this SQL in **SQL Editor** to add sample categories:

```sql
INSERT INTO categories (name, display_order) VALUES
  ('Coffee', 1),
  ('Hot Beverages', 2),
  ('Cold Beverages', 3),
  ('Milkshakes', 4),
  ('Breakfast', 5),
  ('Snacks', 6),
  ('Desserts', 7),
  ('Starter', 8);
```

Add sample menu items:

```sql
INSERT INTO menu_items (name, price, category, description, available) VALUES
  ('Cappuccino', 150, 'Coffee', 'Rich espresso with steamed milk and foam', true),
  ('Latte', 160, 'Coffee', 'Smooth espresso with steamed milk', true),
  ('Espresso', 120, 'Coffee', 'Strong and bold coffee shot', true),
  ('Masala Chai', 60, 'Hot Beverages', 'Traditional Indian spiced tea', true),
  ('Green Tea', 80, 'Hot Beverages', 'Healthy and refreshing green tea', true),
  ('Iced Coffee', 160, 'Cold Beverages', 'Chilled coffee with ice', true),
  ('Chocolate Shake', 180, 'Milkshakes', 'Thick chocolate milkshake', true),
  ('Pancakes', 220, 'Breakfast', 'Fluffy pancakes with maple syrup', true);
```

---

## Step 7: Enable Realtime (Optional but Recommended)

1. Go to **Database** → **Replication** in sidebar
2. Find your tables: `menu_items`, `orders`, `categories`
3. Toggle **Realtime** to ON for each table
4. This enables live updates in your app!

---

## Step 8: Test Your App

```bash
# Make sure dependencies are installed
npm install

# Run development server
npm run dev
```

Visit http://localhost:3000 and test:
- ✅ View menu items
- ✅ Place an order
- ✅ Admin login at `/admin/login`
- ✅ Dashboard shows real-time data
- ✅ Add menu items with images
- ✅ Manage orders

---

## Step 9: Deploy to Production

**Option A: Vercel (Recommended)**
1. Push code to GitHub
2. Import to Vercel: [vercel.com/new](https://vercel.com/new)
3. Add environment variables in Vercel dashboard
4. Deploy!

**Option B: Vercel CLI**
```bash
npm install -g vercel
vercel login
vercel
# Add env variables when prompted
vercel --prod
```

---

## 🔧 Troubleshooting

**Issue**: "Invalid API key"
- **Solution**: Double-check `.env.local` has correct URL and anon key

**Issue**: "Permission denied" when inserting
- **Solution**: Check RLS policies are created correctly

**Issue**: Images not uploading
- **Solution**: Verify storage bucket is public and has correct policies

**Issue**: Real-time not working
- **Solution**: Enable Realtime replication for your tables

---

## 📚 Useful Links

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
- [Next.js with Supabase](https://supabase.com/docs/guides/with-nextjs)

---

## 🎉 You're Done!

Your café website is now powered by Supabase with:
- ✅ PostgreSQL database
- ✅ Real-time updates
- ✅ Authentication
- ✅ File storage
- ✅ Row Level Security

Enjoy managing your café! ☕
