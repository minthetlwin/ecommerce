# Fullstack Ecommerce App

A modern fullstack ecommerce application built with React, Node.js, and Supabase.

## 🛠️ Tech Stack

**Frontend:**
- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- shadcn/ui (UI components)

**Backend:**
- Node.js + Express
- TypeScript
- Drizzle ORM (database toolkit)
- Supabase PostgreSQL (database)

## 🚀 Quick Start

**For detailed setup instructions, see [SETUP.md](./SETUP.md)**

```bash
# Clone and install
git clone <repository-url>
cd ecommerce

# Setup backend
cd Backend
npm install
# Add your .env file (see SETUP.md)
npm run dev

# Setup frontend (new terminal)
cd ../frontend
npm install
npm run dev
```

## 📁 Project Structure

```
ecommerce/
├── Backend/           # Node.js API server
│   ├── src/
│   │   ├── server.ts  # Express server
│   │   ├── db.ts      # Database connection
│   │   └── schema.ts  # Database schema
│   ├── .env           # Environment variables
│   └── package.json
├── frontend/          # React application
│   ├── src/
│   └── package.json
├── SETUP.md          # Detailed setup guide
└── README.md         # This file
```

## 🔧 Development

**Backend** (http://localhost:5000)
```bash
cd Backend
npm run dev      # Development server
npm run build    # Build for production
```

**Frontend** (http://localhost:5173)
```bash
cd frontend
npm run dev      # Development server
npm run build    # Build for production
```

## 📡 API Endpoints

- `GET /` - Health check
- `POST /add-user` - Create user
- `GET /users` - Get all users

## 🗄️ Database

Using Supabase PostgreSQL with Drizzle ORM.

**Current Schema:**
- `users` table: id, name, email, password, created_at

## 🤝 Contributing

1. Follow the [SETUP.md](./SETUP.md) guide
2. Create feature branches
3. Make sure both backend and frontend work
4. Test API endpoints

## 📚 Documentation

- [Setup Guide](./SETUP.md) - Complete installation instructions
- [Drizzle ORM](https://orm.drizzle.team/docs/overview)
- [Supabase](https://supabase.com/docs)
- [React](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)

## 🛠️ Tools

- **API Testing:** Postman
- **Database:** Supabase Dashboard
- **Deployment:** Vercel (frontend), Railway/Render (backend)