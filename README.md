# Cartelia Frontend

Complete modern dashboard for the Cartelia SaaS platform - the AI Copilot for restaurant owners.

## Features

### Authenticated Dashboard
- **Dashboard**: KPIs, AI Copilot suggestions, recent activity
- **Avis (Reviews)**: Manage reviews, AI-generated replies, request reviews via email/WhatsApp
- **Marketing**: Create and manage campaigns (email & WhatsApp), templates library
- **Analytics**: Performance tracking with charts, ROI by channel, export reports
- **QR & NFC**: Generate QR codes, track scans and conversions
- **Settings**: Restaurant branding, WhatsApp integration, Google Business pairing
- **Onboarding**: Multi-step wizard for new users
- **Help**: Documentation, tutorials, support contact form
- **Copilot Chat**: Floating AI assistant panel for quick actions

### Public Pages (Unauthenticated)
- **Landing Page (/)**: Waitlist signup form for beta users
- **Menu (/menu/:id)**: Restaurant menu display via QR code
- **Review (/review/:id)**: Review request page with Google and WhatsApp links
- **Registration (/register/:id)**: Customer registration with GDPR consent

## Tech Stack

- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS (dark theme with violet #9317FD primary color)
- **Routing**: React Router v6
- **Auth**: Supabase Auth
- **State**: React Query (TanStack Query)
- **Forms**: React Hook Form + Zod validation
- **Charts**: Chart.js + react-chartjs-2
- **Storage**: Supabase Storage (for logo/image uploads)
- **API Client**: Centralized fetch wrapper with auto-auth headers

## Project Structure

```
cartelia-frontend/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── layout/       # Sidebar, Header, DashboardLayout
│   │   ├── ui/           # KPICard, Button, DataTable
│   │   ├── modals/       # Modal component
│   │   ├── charts/       # LineChart (Chart.js wrapper)
│   │   ├── chat/         # CopilotChat
│   │   └── toast/        # ToastProvider
│   ├── pages/            # Route pages
│   │   ├── public/       # Public pages (Menu, Review, Register, Waitlist)
│   │   └── [Dashboard, Avis, Marketing, Analytics, QR, Settings, Help, Onboarding, Login]
│   ├── services/         # API service layers
│   │   └── [dashboard, reviews, campaigns, analytics, qr, onboarding, copilot, settings, public, feedback]
│   ├── context/          # AuthContext (session, user, restaurants)
│   ├── lib/              # Core libraries
│   │   ├── supabase.ts   # Supabase client
│   │   ├── api.ts        # Centralized API client
│   │   ├── auth.ts       # Auth helpers (login, signup, logout)
│   │   └── storage.ts    # Supabase Storage helpers
│   ├── styles/           # Global styles
│   ├── App.tsx           # App router and providers
│   └── main.tsx          # Entry point
├── public/               # Static assets
├── docs/                 # Original prototype HTML
├── .env.example          # Environment variables template
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone [repository-url]
cd cartelia-frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here

# Backend API
VITE_API_BASE_URL=https://your-backend-api.com/api

# Environment
VITE_ENV=development
```

**Getting Supabase credentials:**
1. Go to [supabase.com](https://supabase.com) and create a project
2. Navigate to **Settings > API**
3. Copy the **Project URL** → `VITE_SUPABASE_URL`
4. Copy the **anon public** key → `VITE_SUPABASE_ANON_KEY`

**Backend API:**
Replace `https://your-backend-api.com/api` with your Cartelia-SaaS backend URL (e.g., `https://api.cartelia.com/api`).

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### 5. Build for Production

```bash
npm run build
```

The production build will be in the `dist/` folder.

## Deployment (Non-Developer Guide)

### Option 1: Vercel (Recommended)

1. **Create a Vercel account** at [vercel.com](https://vercel.com)
2. **Connect your GitHub repository**:
   - Click "Add New Project"
   - Import your repository
3. **Configure environment variables**:
   - In project settings, go to **Environment Variables**
   - Add all variables from `.env.example`:
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`
     - `VITE_API_BASE_URL`
     - `VITE_ENV=production`
4. **Deploy**:
   - Click "Deploy"
   - Your app will be live at `https://your-project.vercel.app`

**Auto-deployments**: Every push to `main` branch will trigger a new deployment.

### Option 2: Netlify

1. **Create a Netlify account** at [netlify.com](https://netlify.com)
2. **Connect your repository**:
   - Click "Add new site" > "Import an existing project"
   - Connect to GitHub and select your repo
3. **Build settings**:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. **Environment variables**:
   - In **Site settings > Build & deploy > Environment**
   - Add all variables from `.env.example`
5. **Deploy**: Click "Deploy site"

### Option 3: Cloudflare Pages

1. **Create a Cloudflare account** at [cloudflare.com](https://cloudflare.com)
2. **Go to Pages** and click "Create a project"
3. **Connect your Git repository**
4. **Build settings**:
   - Build command: `npm run build`
   - Build output directory: `dist`
5. **Environment variables**: Add all from `.env.example`
6. **Deploy**: Click "Save and Deploy"

## API Integration

The app connects to the Cartelia-SaaS backend. All API calls are handled through the centralized `api` client in `src/lib/api.ts`, which:
- Automatically injects the Supabase auth token in `Authorization` header
- Handles errors and retries
- Provides typed request/response wrappers

### Key API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/auth/me` | GET | Fetch current user + restaurants |
| `/dashboard/stats` | GET | Dashboard KPIs |
| `/avis` | GET | List reviews |
| `/avis/reply` | POST | Reply to review |
| `/avis/request` | POST | Request reviews via email/WhatsApp |
| `/campaigns` | GET | List campaigns |
| `/campaigns/create` | POST | Create new campaign |
| `/campaigns/send` | POST | Send campaign |
| `/qr` | GET | List QR codes |
| `/qr/create` | POST | Create QR code |
| `/copilot` | POST | Send command to AI Copilot |
| `/integrations/whatsapp/qr` | GET | Get WhatsApp pairing QR |
| `/integrations/whatsapp/status` | GET | Check WhatsApp connection |
| `/restaurant/update` | POST | Update restaurant settings |
| `/menu/:id` | GET | Public menu page |
| `/review/:id` | GET | Public review page |
| `/register/:id` | GET | Public registration page |
| `/public/register` | POST | Submit customer registration |
| `/waitlist` | POST | Submit waitlist signup |
| `/feedback` | POST | Submit beta feedback |

## Authentication Flow

1. User visits `/login` or lands on a public page (`/`, `/menu/:id`, etc.)
2. For protected routes (`/app/*`):
   - `AuthProvider` checks Supabase session
   - If no session → redirect to `/login`
   - If session exists → fetch user profile via `/auth/me`
3. Login/Signup:
   - Calls `supabase.auth.signInWithPassword` or `signUp`
   - On success, hydrates user profile and restaurants
   - Redirects to `/app/dashboard`
4. Protected pages:
   - All `/app/*` routes wrapped in `ProtectedRoute` component
   - Session persisted in Supabase localStorage
   - Auto-refresh tokens managed by Supabase client

## Key Features Detail

### Copilot Chat
- Floating panel (toggle in header)
- Quick action chips (e.g., "Créer une campagne", "Répondre aux avis")
- Sends commands to `POST /copilot` and displays AI responses
- Supports multi-turn conversations

### Campaign Wizard
- Multi-step modal for creating campaigns
- Select channel (email/WhatsApp), audience segment, message/template, scheduling
- Preview before sending

### QR Code Generation
- Create QR codes for menu, review request, registration, feedback
- Track scans and conversions
- Display QR image and public URL for sharing

### WhatsApp Integration
- Display pairing QR from backend (`GET /integrations/whatsapp/qr`)
- Show connection status (connected/pending/disconnected)
- Enable WhatsApp campaigns once paired

### Analytics Dashboard
- Line chart for reviews trend (Chart.js)
- Bar/pie charts for ROI by channel, scans by location
- Date range filters (7d, 30d, 90d, 12m)
- Export button (downloads CSV or PDF from backend)

### Responsive Design
- Mobile-friendly layout (collapsible sidebar, stacked cards)
- Touch-optimized buttons and forms
- Adaptive typography and spacing

## Development Notes

### Code Conventions
- **TypeScript strict mode** enabled
- **Components**: Functional components with hooks
- **State management**: React Query for server state, React Context for global client state
- **Forms**: react-hook-form + zod validation
- **Styling**: Tailwind utility classes, scoped with dark theme
- **File naming**: PascalCase for components, camelCase for utilities

### Adding a New Page
1. Create component in `src/pages/MyPage.tsx`
2. Add route in `src/App.tsx` under `/app` routes
3. Add navigation link in `src/components/layout/Sidebar.tsx`
4. Create service in `src/services/myService.ts` if needed
5. Use `useQuery` from React Query to fetch data

### Adding a New API Endpoint
1. Update or create service in `src/services/`
2. Define TypeScript types for request/response
3. Use `api.get`, `api.post`, `api.put`, `api.delete` from `src/lib/api.ts`
4. Handle errors with try/catch and display toast notifications

## Troubleshooting

### "Supabase not configured" warning
- Ensure `.env` has valid `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- Restart dev server after changing env vars

### API calls fail with 401 Unauthorized
- Check if user is logged in (session exists)
- Verify backend API URL is correct (`VITE_API_BASE_URL`)
- Ensure backend accepts Supabase JWT in `Authorization: Bearer <token>` header

### Charts not rendering
- Check browser console for errors
- Ensure data format matches Chart.js expectations (arrays of numbers/strings)

### Build fails
- Run `npm install` to ensure all dependencies are installed
- Check TypeScript errors: `npx tsc --noEmit`
- Clear cache: `rm -rf node_modules dist && npm install && npm run build`

## Support

For issues or questions:
- Open an issue on GitHub
- Contact support via the Help page in the dashboard
- Email: support@cartelia.com

## License

Proprietary - © 2024 Cartelia. All rights reserved.
