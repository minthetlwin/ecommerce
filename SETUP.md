# Fullstack Ecommerce App Setup Guide

**Tech Stack:** React + Tailwind + shadcn/ui + Node.js + Drizzle ORM + Supabase

## 🚀 Quick Start for Collaborators

### Prerequisites
- Node.js 18+ installed
- Git installed
- Supabase account (free)

### 1. Clone & Install
```bash
git clone <repository-url>
cd ecommerce

# Install backend dependencies
cd Backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Database Setup (Supabase)

#### Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Sign up/Login
3. Click "New Project"
4. Choose organization, enter project name
5. Set database password (save this!)
6. Wait for project creation (~2 minutes)

#### Get Database Connection
1. In your Supabase dashboard, go to **Settings** → **Database**
2. Scroll to **Connection parameters**
3. Copy the **Connection string** (URI format)
4. It looks like: `postgresql://postgres.xxx:[YOUR-PASSWORD]@xxx.pooler.supabase.com:6543/postgres`

### 3. Backend Environment Setup

Create `.env` file in `Backend/` folder:
```env
DATABASE_URL="postgresql://postgres.xxx:[YOUR-PASSWORD]@xxx.pooler.supabase.com:6543/postgres"
PORT=5000
```

**⚠️ Replace `[YOUR-PASSWORD]` with your actual Supabase database password**

### 4. Database Migration
```bash
cd Backend

# Generate migration files
npx drizzle-kit generate

# Apply migrations to database
npx drizzle-kit migrate
```

### 5. Start Development Servers

#### Backend (Terminal 1)
```bash
cd Backend
npm run dev
```
Server runs on: http://localhost:5000

#### Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```
App runs on: http://localhost:5173

### 6. Test API Connection
Visit http://localhost:5000 - should show: "Backend connected with Supabase via Drizzle ORM 🚀"

## 📁 Project Structure
```
ecommerce/
├── Backend/           # Node.js + Express + Drizzle ORM
│   ├── src/
│   │   ├── server.ts  # Main server file
│   │   ├── db.ts      # Database connection
│   │   └── schema.ts  # Database schema
│   ├── .env           # Environment variables
│   └── package.json
└── frontend/          # React + Vite + Tailwind
    ├── src/
    └── package.json
```

## 🔧 Development Commands

### Backend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 🗄️ Database Schema

Current tables:
- **users**: id, name, email, password, created_at

## 📡 API Endpoints

- `GET /` - Health check
- `POST /add-user` - Add new user
- `GET /users` - Get all users

## 🐳 Docker Setup (Optional)

```bash
cd Backend
docker-compose up --build
```

## 🔍 Troubleshooting

### Database Connection Issues
1. Verify DATABASE_URL in .env file
2. Check Supabase project is active
3. Ensure password doesn't contain special characters that need encoding

### Migration Errors
- If "relation already exists": Table already created, skip migration
- If connection fails: Check DATABASE_URL format

### Port Conflicts
- Backend: Change PORT in .env file
- Frontend: Vite will auto-assign different port

## 📚 Documentation Links

🔗 [Drizzle ORM Docs](https://orm.drizzle.team/docs/overview)
🔗 [Supabase PostgreSQL Docs](https://supabase.com/docs/guides/database)
🔗 [Express Docs](https://expressjs.com/en/starter/installing.html)
🔗 [React Docs](https://react.dev)
🔗 [Tailwind CSS Docs](https://tailwindcss.com/docs)
🔗 [shadcn/ui Docs](https://ui.shadcn.com)