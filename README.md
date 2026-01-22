# Café Delight - Full-Stack Website

A modern, database-driven café website with a secure admin panel built with Next.js 14, Firebase, and TypeScript.

## Features

### Public Website
- **Home Page**: Animated hero section with featured menu categories
- **Menu Page**: Real-time menu browsing with category filtering
- **Order Page**: Table ordering system with live cart management

### Admin Panel
- **Dashboard**: Revenue analytics with animated charts (Recharts)
- **Orders Management**: Real-time order tracking with status updates
- **Menu Management**: Full CRUD operations with Firebase Storage image uploads
- **Authentication**: Secure Firebase Auth login

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Backend**: Firebase (Firestore, Auth, Storage)
- **Styling**: CSS Modules with custom design system
- **Charts**: Recharts
- **Animations**: Framer Motion

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Firebase project created

### Installation

1. **Clone or navigate to the project**
   ```bash
   cd "d:/Cafe site"
   ```

2. **Install dependencies** (already done)
   ```bash
   npm install
   ```

3. **Set up Firebase**
   
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project or use existing one
   - Enable Firestore Database, Authentication (Email/Password), and Storage
   - Get your Firebase config from Project Settings > Your apps

4. **Configure environment variables**
   
   - Copy `.env.example` to `.env.local`
   ```bash
   cp .env.example .env.local
   ```
   
   - Fill in your Firebase credentials in `.env.local`:
   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

5. **Set up Firestore Security Rules**
   
   In Firebase Console > Firestore Database > Rules, paste:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /menuItems/{item} {
         allow read: if true;
         allow write: if request.auth != null;
       }
       
       match /categories/{category} {
         allow read: if true;
         allow write: if request.auth != null;
       }
       
       match /orders/{order} {
         allow create: if true;
         allow read, update, delete: if request.auth != null;
       }
     }
   }
   ```

6. **Set up Storage Security Rules**
   
   In Firebase Console > Storage > Rules, paste:
   ```javascript
   rules_version = '2';
   service firebase.storage {
     match /b/{bucket}/o {
       match /menu-images/{imageId} {
         allow read: if true;
         allow write: if request.auth != null;
       }
     }
   }
   ```

7. **Seed the database** (optional - adds sample data)
   
   - Uncomment the last line in `scripts/seed-database.ts`
   - Run: `npm run dev` and open the browser console
   - The script will populate categories and menu items

8. **Create admin account**
   
   In Firebase Console > Authentication > Users > Add user:
   - Email: admin@cafedelight.com (or your email)
   - Password: (create a secure password)

9. **Run the development server**
   ```bash
   npm run dev
   ```

10. **Open in browser**
    - Public site: http://localhost:3000
    - Admin login: http://localhost:3000/admin/login

## Project Structure

```
d:/Cafe site/
├── app/                     # Next.js app router
│   ├── page.tsx            # Home page
│   ├── menu/               # Menu page
│   ├── order/              # Order page
│   └── admin/              # Admin panel
│       ├── login/          # Admin login
│       ├── dashboard/      # Analytics dashboard
│       ├── orders/         # Order management
│       └── menu/           # Menu CRUD
├── components/
│   ├── public/             # Public-facing components
│   └── admin/              # Admin panel components
├── lib/                    # Firebase & utilities
├── hooks/                  # Custom React hooks
├── types/                  # TypeScript types
├── styles/                 # Global styles
└── scripts/                # Helper scripts
```

## Key Features

### Real-time Data Sync
- All menu changes reflect instantly on public pages
- Live order updates in admin panel
- No redeployment required

### Premium Design
- Dark + beige + caramel color palette
- Glassmorphism effects
- Smooth animations and transitions
- Fully responsive (mobile, tablet, desktop)

### Admin Analytics
- Revenue tracking (daily, weekly, monthly)
- Order statistics
- Category sales breakdown
- Visual charts and graphs

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project to Vercel
3. Add environment variables
4. Deploy

### Build for Production

```bash
npm run build
npm start
```

## Environment Variables

Create `.env.local` with:

```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

## Support

For Firebase setup help, refer to:
- [Firebase Documentation](https://firebase.google.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)

## License

MIT
