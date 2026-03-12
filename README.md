<div align="center">

# ⚔️ QuestFit

### *Level up your body. Conquer your limits.*
### *Evolua seu corpo. Conquiste seus limites.*

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?style=flat-square&logo=prisma)](https://www.prisma.io/)
[![Neon](https://img.shields.io/badge/Neon-PostgreSQL-00E599?style=flat-square)](https://neon.tech/)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=flat-square&logo=vercel)](https://vercel.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

</div>

---

## 🇧🇷 Português

**QuestFit** é uma plataforma web de fitness e nutrição gamificada. Registre treinos, dieta e cardio, ganhe XP, suba de nível, desbloqueie conquistas e compita com amigos — tudo com uma narrativa épica de RPG.

### O Problema
Apps de fitness são funcionais, mas monótonos. Apps de gamificação não têm profundidade de rastreamento nutricional e de treino. O QuestFit une os dois mundos com rastreamento real de dados (macros, micros, séries, cargas, cardio) e mecânicas de RPG genuínas.

### Diferenciais
- **Sistema RPG unificado:** treino + dieta + cardio contribuem para o mesmo XP
- **Anamnese inteligente:** coleta dados físicos e define metas personalizadas de macros/micros automaticamente
- **Treino em Party:** grupos de até 8 pessoas treinam juntos com XP compartilhado
- **Monetização cosmética:** VIP desbloqueia GIFs, bordas animadas, títulos — sem pay-to-win
- **Multilíngue:** PT-BR e EN-US desde o dia 1
- **100% serverless:** stack completo na Vercel, sem servidor dedicado

---

## 🇺🇸 English

**QuestFit** is a gamified fitness and nutrition web platform. Log workouts, diet and cardio, earn XP, level up, unlock achievements and compete with friends — all wrapped in an epic RPG narrative.

### The Problem
Fitness apps are functional but boring. Gamification apps lack nutritional and workout tracking depth. QuestFit combines both worlds with real data depth (macros, micros, sets, loads, cardio) and genuine RPG mechanics.

### Key Features
- **Unified RPG System:** workout + diet + cardio all feed the same XP pool
- **Smart Anamnesis:** collects physical data and auto-generates personalized macro/micro goals
- **Party Training:** groups of up to 8 people train together with shared XP bonuses
- **Cosmetic Monetization:** VIP unlocks GIFs, animated borders, custom titles — zero pay-to-win
- **Multilingual:** PT-BR and EN-US from day one
- **100% Serverless:** full stack on Vercel, no dedicated server required

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Framework** | Next.js 14 (App Router) | Frontend + API Routes |
| **Language** | TypeScript 5 | Full-stack type safety |
| **Database** | Neon (PostgreSQL serverless) | Main data store |
| **ORM** | Prisma 5 | Schema, migrations, queries |
| **Auth** | NextAuth.js v5 | Email/password + Google OAuth |
| **Styling** | Tailwind CSS | Utility-first CSS |
| **Components** | shadcn/ui | Accessible component library |
| **State** | Zustand | Client-side state management |
| **Data Fetching** | TanStack Query v5 | Server state & caching |
| **Forms** | React Hook Form + Zod | Form validation |
| **Animations** | Framer Motion | RPG transitions & effects |
| **Charts** | Recharts | Macro rings, attribute bars |
| **i18n** | next-intl | PT-BR / EN-US |
| **Deployment** | Vercel | Hosting, CI/CD, Edge Functions |
| **Fonts** | Rajdhani, Inter, JetBrains Mono | RPG aesthetic + readability |

### Why this stack? / Por que essa stack?

> **🇧🇷** Com Next.js 14 e API Routes, eliminamos a necessidade de um servidor NestJS separado. Tudo roda como funções serverless na Vercel — custo zero no plano gratuito. O Neon fornece PostgreSQL serverless com pool de conexões automático, perfeito para ambientes serverless.

> **🇺🇸** By using Next.js 14 with API Routes, we eliminate the need for a separate NestJS server. Everything runs as serverless functions on Vercel — zero cost on the free tier. Neon provides serverless PostgreSQL with automatic connection pooling, ideal for serverless environments.

---

## 📁 Project Structure / Estrutura do Projeto

```
questfit/
├── src/
│   ├── app/                        # Next.js App Router
│   │   ├── (auth)/                 # Auth pages (login, register)
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── anamnesis/          # Onboarding flow
│   │   ├── (dashboard)/            # Authenticated pages
│   │   │   ├── home/               # Dashboard
│   │   │   ├── workout/            # Training module
│   │   │   ├── diet/               # Nutrition module
│   │   │   ├── cardio/             # Cardio module
│   │   │   ├── ranking/            # Leaderboards
│   │   │   ├── profile/            # User profile
│   │   │   └── settings/           # App settings
│   │   ├── api/                    # API Routes (serverless)
│   │   │   ├── auth/               # NextAuth + custom auth
│   │   │   ├── users/
│   │   │   ├── workout/
│   │   │   ├── diet/
│   │   │   ├── cardio/
│   │   │   ├── ranking/
│   │   │   ├── xp/
│   │   │   ├── party/
│   │   │   └── subscriptions/
│   │   ├── layout.tsx              # Root layout (theme + fonts)
│   │   └── globals.css             # 6 themes via CSS Custom Properties
│   ├── components/
│   │   ├── ui/                     # shadcn/ui base components
│   │   ├── rpg/                    # XP bars, level badges, attributes
│   │   ├── workout/                # Set rows, exercise cards
│   │   ├── diet/                   # Macro rings, meal items
│   │   ├── cardio/                 # Session cards
│   │   ├── ranking/                # Podium, ranking table
│   │   ├── party/                  # Party member cards
│   │   └── shared/                 # Layout, nav, modals
│   ├── lib/
│   │   ├── prisma.ts               # Prisma client singleton
│   │   ├── auth.ts                 # NextAuth config
│   │   ├── xp.ts                   # XP calculation engine
│   │   ├── anamnesis.ts            # TMB/TDEE/BMI formulas
│   │   ├── achievements.ts         # Achievement trigger checker
│   │   └── utils.ts                # Shared utilities
│   ├── hooks/                      # Custom React hooks
│   ├── store/                      # Zustand stores (theme, user)
│   ├── i18n/
│   │   ├── pt.json                 # Portuguese strings
│   │   └── en.json                 # English strings
│   └── types/                      # Shared TypeScript types
├── prisma/
│   ├── schema.prisma               # Full database schema
│   ├── migrations/                 # Auto-generated migrations
│   └── seed.ts                     # Seed data (exercises, achievements)
├── public/
│   └── fonts/                      # Self-hosted fonts (optional)
├── .env.example                    # Environment variables template
├── .env.local                      # Local secrets (gitignored)
├── next.config.ts                  # Next.js config + next-intl
├── tailwind.config.ts              # Tailwind with CSS var tokens
├── middleware.ts                   # Auth middleware (protected routes)
└── package.json
```

---

## 🚀 Getting Started / Como Rodar o Projeto

### Prerequisites / Pré-requisitos

- Node.js 20+
- pnpm 9+ (`npm install -g pnpm`)
- A [Neon](https://neon.tech) account (free tier)
- A [Vercel](https://vercel.com) account (free tier)
- A [Google Cloud](https://console.cloud.google.com) project (for OAuth)

---

### 1. Clone the repository / Clone o repositório

```bash
git clone https://github.com/YOUR_USERNAME/questfit.git
cd questfit
```

### 2. Install dependencies / Instale as dependências

```bash
pnpm install
```

### 3. Set up environment variables / Configure as variáveis de ambiente

```bash
cp .env.example .env.local
```

Edit `.env.local` with your values:

```env
# Database (Neon)
DATABASE_URL="postgresql://user:password@host/questfit?sslmode=require"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-random-secret-here"   # openssl rand -base64 32

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 4. Set up the database / Configure o banco de dados

```bash
# Push schema to Neon
pnpm prisma migrate dev --name init

# Seed exercises and achievements
pnpm prisma db seed
```

### 5. Run locally / Rode localmente

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

### Deploy to Vercel / Deploy na Vercel

1. Push your code to GitHub
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Select **Next.js** as the framework preset
4. Add all environment variables from `.env.example`
5. Connect your **Neon** database via Vercel's Storage tab (or paste the `DATABASE_URL` manually)
6. Click **Deploy** ✅

> **Tip / Dica:** Use `vercel env pull .env.local` after linking your project to sync environment variables automatically.

---

## 🗺️ RPG System / Sistema RPG

### Levels & Classes / Níveis e Classes

| Level | XP Required | Class (EN) | Classe (PT) |
|-------|-------------|------------|-------------|
| 1 | 0 | 🪨 Newcomer | Iniciante |
| 2 | 1,000 | 🗡️ Apprentice | Aprendiz |
| 3 | 3,000 | ⚔️ Warrior | Guerreiro |
| 4 | 7,000 | 🛡️ Veteran | Veterano |
| 5 | 15,000 | 🔥 Elite | Elite |
| 6 | 30,000 | 💎 Legendary | Lendário |
| 7 | 60,000 | 👑 Immortal | Imortal |

### Attributes / Atributos

| Attribute | Symbol | Source |
|-----------|--------|--------|
| **STR** (Strength/Força) | ⚔️ | Weightlifting volume |
| **END** (Endurance/Resistência) | 🛡️ | Cardio minutes |
| **VIT** (Vitality/Vitalidade) | 💚 | Diet consistency |
| **AGI** (Agility/Agilidade) | ⚡ | Running pace |

### Specializations / Especializações (unlocks at Level 3)

| Name | Bonus |
|------|-------|
| 🏋️ Hercules | +15% XP from strength workouts |
| 🏃 Hermes | +15% XP from cardio |
| 🥗 Apollo | +15% XP from diet/nutrition |
| ⚖️ Athena | +10% XP from everything |

---

## ✅ Roadmap / Tarefas

### Phase 1 — MVP *(In Progress)*

- [x] Project setup (Next.js 14 + Neon + Prisma)
- [x] Database schema (all models)
- [x] Theme system (6 themes, anti-flash)
- [ ] Auth (email/password + Google OAuth via NextAuth)
- [ ] Onboarding & Anamnesis flow
- [ ] XP engine (calculations, caps, specialization multipliers)
- [ ] Dashboard (calories, macros, XP bar, level badge)
- [ ] Workout module — solo (sets, reps, weight, PRs)
- [ ] Diet module (TACO DB + Open Food Facts API)
- [ ] Cardio module (manual + timer sessions)
- [ ] User profile (avatar, banner, attributes, achievements)
- [ ] Friends system (add, accept, block)
- [ ] Global & friends ranking
- [ ] Streak system + notifications

### Phase 2 — Social & Monetization

- [ ] Party training (real-time via Server-Sent Events)
- [ ] Activity feed + reactions
- [ ] Full achievements system (all 20+ achievements)
- [ ] Stripe integration (VIP / VIP+ / PRO plans)
- [ ] GIF avatars/banners for VIP+
- [ ] Animated profile borders (CSS conic-gradient)
- [ ] Custom food & recipes
- [ ] 2FA (TOTP)
- [ ] Moderation system + reports queue
- [ ] LGPD/GDPR data export & deletion

### Phase 3 — Scale

- [ ] Mobile app (Expo / React Native)
- [ ] Wearables integration (Apple Health, Google Fit)
- [ ] Barcode scanner for foods
- [ ] Advanced analytics (trends, correlations)
- [ ] Personal trainer dashboard
- [ ] User challenges & duels
- [ ] Public API for partners

---

## 🎨 Themes / Temas

QuestFit ships with 6 built-in themes (3 accent colors × 2 modes):

| Theme | `data-theme` |
|-------|-------------|
| Dark Red *(default)* | `dark-red` |
| Dark Orange | `dark-orange` |
| Dark Gold | `dark-gold` |
| Light Red | `light-red` |
| Light Orange | `light-orange` |
| Light Gold | `light-gold` |

Applied via `data-theme` on `<html>` using CSS Custom Properties. An inline script prevents flash of unstyled content (FOUC).

---

## 🔒 Security / Segurança

- Passwords hashed with **bcrypt** (cost factor 12)
- JWT via **NextAuth** (access token 15min, refresh 7 days in HttpOnly cookie)
- Rate limiting on auth routes (5 attempts / 15min per IP)
- All inputs validated with **Zod** server-side
- Medical data (anamnesis conditions) stored encrypted
- LGPD-compliant: data export, right to deletion (7-day grace period)
- HTTPS enforced, HSTS headers via `next.config.ts`

---

## 🤝 Contributing / Contribuindo

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## 📄 License / Licença

MIT — see [LICENSE](LICENSE).

---

<div align="center">
Made with ⚔️ and ☕ &nbsp;|&nbsp; Built on Vercel &nbsp;|&nbsp; Powered by Neon
</div>
