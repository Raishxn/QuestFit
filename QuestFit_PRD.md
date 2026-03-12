# ⚔️ QuestFit — Product Requirements Document (PRD)
## Gamified Fitness & Nutrition Platform / Plataforma de Fitness & Nutrição Gamificada

**Version / Versão: 1.0 • 2025**
**App Name / Nome do App:** QuestFit
**Tagline (EN):** *Level up your body. Conquer your limits.*
**Tagline (PT):** *Evolua seu corpo. Conquiste seus limites.*
**i18n:** Português (BR) + English (US)
**Platform:** Web only (Phase 1) — Mobile via Expo (Phase 3)

---

## 1. Vision / Visão Geral

**QuestFit** transforms the fitness journey into a genuine RPG experience. Users log workouts, diet and cardio, earn XP, level up, unlock achievements, and compete on global and friend leaderboards.

**QuestFit** transforma a jornada fitness em uma experiência de RPG genuína. Usuários registram treinos, dieta e cardio, ganham XP, sobem de nível, desbloqueiam conquistas e competem em rankings globais e entre amigos.

### The Problem / O Problema
Fitness apps are functional but monotonous. Gamification apps lack nutritional and training tracking depth. QuestFit combines both worlds with real data depth (macros, micros, sets, loads, cardio) and genuine RPG mechanics.

Apps de fitness são funcionais mas monótonos. Apps de gamificação não têm profundidade de tracking nutricional e de treino. QuestFit une os dois mundos.

### Differentials / Diferenciais
- Unified RPG System: workout + diet + cardio → same XP pool
- Smart Anamnesis: collects physical data → auto-generates macro/micro targets
- Party Training: groups of up to 8 train together with shared XP
- Cosmetic monetization: VIP unlocks GIFs, animated borders, titles — zero pay-to-win
- Multilingual: PT-BR and EN-US from day one
- 100% serverless on Vercel — zero infrastructure cost to start

---

## 2. Target Audience / Público-Alvo

**Primary / Primário:** People aged 18-35 who go to the gym or work out at home, with some familiarity with games/RPG.

**Secondary / Secundário:** Personal trainers who want to track clients in a gamified way.

**Personas:**
- **"The Gamer Fitness"** (22): plays games, wants a gym that "feels like an RPG"
- **"The Consistent One"** (28): has trained for 2 years, wants precise macro tracking and progress visibility
- **"The Social One"** (25): wants to train with friends, compete on rankings, share progress

---

## 3. Core Features / Funcionalidades Core

### 3.1 Dashboard (Home)
- Daily overview: calories consumed vs. target, macros as progress bars
- Most critical micronutrient goals (iron, vitamin D, etc.)
- Current BMI and category
- Daily XP and current streak
- RPG level progress bar
- Next planned workout
- Friend ranking (top 5, user's position)
- Recent activity feed (own + friends)

### 3.2 Modules / Módulos
- **Solo Workout:** log sets, reps, weight, rest timers
- **Party Workout:** create group, train in sync, shared XP bonus
- **Diet:** log meals with food lookup (TACO DB + Open Food Facts API)
- **Cardio:** log sessions with distance, time, pace or timer
- **Rankings:** global, friends, by modality (strength, cardio, diet)
- **Profile:** avatar, banner, achievements, history, stats

---

## 4. RPG System / Sistema RPG

### 4.1 Unified XP — Sources

| Action | XP | Condition |
|--------|----|-----------|
| Set completed | +2 XP per set | Min 1 set with weight/reps |
| Full workout (≥ 3 exercises) | +30 XP bonus | All planned sets done |
| Party workout complete | +50 XP bonus | ≥ 2 members completed |
| Meal logged | +5 XP | At least 1 item with macros |
| Calorie goal met (±10%) | +20 XP | Once per day |
| All macros in range (±15%) | +30 XP | Once per day |
| Cardio session | +15 XP + 1 XP/min | Min 10 minutes |
| 7-day streak | +100 XP | Once per streak |
| 30-day streak | +500 XP | Once per streak |
| Weekly workout goal met | +150 XP | Once per week |
| Anamnesis complete | +200 XP | Once per account |
| First login of day | +5 XP | Once per day |
| Achievement unlocked | variable | Depends on achievement |

### 4.2 RPG Attributes / Atributos RPG

| Attribute | Symbol | Formula |
|-----------|--------|---------|
| **STR** (Strength) | ⚔️ | `min(100, floor(total_volume_kg / 5000))` |
| **END** (Endurance) | 🛡️ | `min(100, floor(cardio_minutes / 300))` |
| **VIT** (Vitality) | 💚 | `min(100, floor(calorie_goal_days / 3))` |
| **AGI** (Agility) | ⚡ | `min(100, floor(1 / avg_pace_min_km_30d * 10))` |

### 4.3 Levels & Classes / Níveis e Classes

| Level | XP Required | Class (EN) | Classe (PT) | Icon |
|-------|-------------|------------|-------------|------|
| 1 | 0 | Newcomer | Iniciante | 🪨 |
| 2 | 1,000 | Apprentice | Aprendiz | 🗡️ |
| 3 | 3,000 | Warrior | Guerreiro | ⚔️ |
| 4 | 7,000 | Veteran | Veterano | 🛡️ |
| 5 | 15,000 | Elite | Elite | 🔥 |
| 6 | 30,000 | Legendary | Lendário | 💎 |
| 7 | 60,000 | Immortal | Imortal | 👑 |

### 4.4 Specializations / Especializações (unlocks at Level 3)

| Name | Bonus |
|------|-------|
| 🏋️ Hercules | +15% XP from strength workouts |
| 🏃 Hermes | +15% XP from cardio |
| 🥗 Apollo | +15% XP from diet/nutrition |
| ⚖️ Athena | +10% XP from everything |

---

## 5. Anamnesis / Anamnese

### 5.1 Flow / Fluxo
Triggered mandatorily after completing registration (Step 3 of onboarding). User cannot use the app without completing it. Can be redone at any time in Settings → Update Anamnesis.

### 5.2 Data Collected / Dados Coletados

**Physical Data:**
- Biological sex (for BMR calculation)
- Date of birth (auto-calculates age)
- Height (cm)
- Current weight (kg)
- Body fat percentage (optional)
- Circumferences: waist, hip, arm (optional)

**Primary Goal:**
- Fat loss / Perda de gordura
- Muscle gain / Ganho de massa muscular
- Maintenance / Manutenção
- Cardiovascular conditioning / Condicionamento cardiovascular
- General health / Saúde geral

**Activity Level:**
- Sedentary / Sedentário
- Lightly active (1-2x/week)
- Moderately active (3-4x/week)
- Very active (5-6x/week)
- Athlete (2x/day or intense daily training)

### 5.3 Auto-Calculations / Cálculos Automáticos

**BMR (Mifflin-St Jeor):**
```
Male:   BMR = 10 × weight(kg) + 6.25 × height(cm) - 5 × age + 5
Female: BMR = 10 × weight(kg) + 6.25 × height(cm) - 5 × age - 161
```

**TDEE:** BMR × activity factor (1.2 → 1.9)

**Calorie target:**
```
Fat loss:     TDEE × 0.80
Muscle gain:  TDEE × 1.10
Maintenance:  TDEE × 1.00
```

**Macros:**
```
Protein: 2g × weight_kg (loss/gain) or 1.6g × weight_kg (maintenance)
Fat:     25% of total calories ÷ 9
Carbs:   remaining calories ÷ 4
```

---

## 6. Workout Module / Módulo de Treino

### Structure: `Program → Weeks → Training Day → Exercises → Sets`

- **Program:** reusable template (e.g., "PPL 6x", "Full Body 3x")
- **Training Day:** muscle group + planned exercises
- **Exercise:** name, muscle group, equipment, reference link
- **Set:** weight (kg/lb), reps, RPE (optional), rest time

### Key Rules / Regras Principais
- Only one active session per user at a time (409 if attempted)
- `startedAt` set server-side only
- Sets abandoned after 4h with no heartbeat → session marked `ABANDONED` → no XP
- PR = max `weightKg × reps` per exercise (or max reps for calisthenics)
- PR update triggers notification + feed activity

### Plan Limits / Limites por Plano

| Feature | Free | VIP | VIP+ | PRO |
|---------|------|-----|------|-----|
| Saved programs | 2 | 5 | 15 | ∞ |
| Custom exercises | 10 | 30 | 100 | ∞ |
| Workout history | 30 days | 90 days | 1 year | ∞ |
| Active parties | 1 | 2 | 5 | ∞ |

---

## 7. Diet Module / Módulo de Dieta

### Structure: `DietDay → Meals → MealItems → Food`

- Food lookup: TACO DB (local PostgreSQL, ~2000 foods) → Open Food Facts API
- Max 20 meal items per day (anti-abuse)
- Calorie goal checked daily at 23:00 (user's timezone)
- Water tracking: default target = 35ml × weight_kg
- Cannot edit meals older than 7 days (Free) or 30 days (VIP+/PRO)

---

## 8. Cardio Module / Módulo de Cardio

### Calorie Estimation (MET Formula)
```
calories = MET × weight_kg × (duration_min / 60)
```

MET values by type:
- Running light: 7 | Running moderate: 10 | Running intense: 13
- Cycling light: 6 | Cycling moderate: 9
- Swimming: 7 | Walking: 3.5 | Elliptical: 5 | Rowing: 7 | Jump rope: 10 | Other: 5

Min 10 min for XP. Max 12h manual entry.

---

## 9. Social System / Sistema Social

### Friends
- Send/accept/block friend requests
- View friend's public profile and activity

### Activity Feed / Feed de Atividade ("Quest Log")
- Events: workout_complete, pr_broken, level_up, achievement, cardio, diet_goal
- Reactions: 💪 🔥 👏 🎯

### Rankings / Rankings
- Global: weekly, monthly, all-time
- By modality: strength (volume), cardio (minutes), diet (consistency)
- Friend-only ranking
- Party ranking (weekly)

### Party
- Leader creates Party with 6-char alphanumeric code (expires in 24h)
- Max 8 members
- Real-time sync via Server-Sent Events (SSE) — serverless-compatible
- +50 XP bonus when ≥ 2 members complete their workout

---

## 10. Plans & Monetization / Planos e Monetização

| Feature | Free | VIP | VIP+ | PRO |
|---------|------|-----|------|-----|
| **Price (monthly)** | R$0 | R$14.90 | R$29.90 | R$59.90 |
| Avatar GIF | ❌ | ✅ | ✅ | ✅ |
| Banner GIF | ❌ | ✅ | ✅ | ✅ |
| Animated border | ❌ | VIP | VIP+ Premium | Exclusive |
| Custom title | ❌ | ❌ | ✅ | ✅ |
| Animated username | ❌ | ❌ | ❌ | ✅ |
| Workout history | 30 days | 90 days | 1 year | ∞ |
| Saved programs | 2 | 5 | 15 | ∞ |
| Active parties | 1 | 2 | 5 | ∞ |
| Global ranking | Top 100 | Top 500 | Full | Full + exact pos. |
| Data export | ❌ | ❌ | ✅ | ✅ |
| Priority support | ❌ | ❌ | ❌ | ✅ |
| Beta access | ❌ | ❌ | ❌ | ✅ |

> ⚠️ **Plans do NOT affect XP, stats, rankings or achievements. 100% cosmetic and storage.**

VIP trial: 7 days free (requires credit card). One trial per email lifetime.

---

## 11. Tech Stack / Stack Técnica

| Layer | Technology | Notes |
|-------|------------|-------|
| Framework | Next.js 14 (App Router) | Frontend + API Routes (serverless) |
| Language | TypeScript 5 | Strict mode |
| Database | Neon (PostgreSQL serverless) | Free tier: 0.5GB, 190h compute/month |
| ORM | Prisma 5 | Schema-first, type-safe queries |
| Auth | NextAuth.js v5 | Email/password + Google OAuth |
| Styling | Tailwind CSS 3 | Utility-first |
| Components | shadcn/ui | Accessible, unstyled base |
| State | Zustand | Theme + user state |
| Data Fetching | TanStack Query v5 | Server state + caching |
| Forms | React Hook Form + Zod | Type-safe validation |
| Animations | Framer Motion | RPG effects, level-up screen |
| Charts | Recharts | Macro rings, attribute bars |
| Real-time | Server-Sent Events (SSE) | Party sync — serverless compatible |
| i18n | next-intl | PT-BR / EN-US |
| Deployment | Vercel | Free tier |
| CI/CD | GitHub Actions + Vercel | Auto-deploy on push to main |

> **Why SSE instead of Socket.IO?** Socket.IO requires a persistent server (incompatible with Vercel's serverless model). SSE works natively with HTTP and Vercel Edge Functions, enabling real-time features without infrastructure costs.

---

## 12. Project Structure / Estrutura de Pastas

```
questfit/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── anamnesis/
│   │   ├── (dashboard)/
│   │   │   ├── home/
│   │   │   ├── workout/
│   │   │   ├── diet/
│   │   │   ├── cardio/
│   │   │   ├── ranking/
│   │   │   ├── profile/
│   │   │   └── settings/
│   │   ├── api/
│   │   │   ├── auth/[...nextauth]/
│   │   │   ├── users/
│   │   │   ├── workout/
│   │   │   ├── diet/
│   │   │   ├── cardio/
│   │   │   ├── xp/
│   │   │   ├── ranking/
│   │   │   ├── party/
│   │   │   └── subscriptions/
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/          (shadcn/ui)
│   │   ├── rpg/         (XP bar, level badge, attributes)
│   │   ├── workout/
│   │   ├── diet/
│   │   ├── cardio/
│   │   ├── ranking/
│   │   ├── party/
│   │   └── shared/
│   ├── lib/
│   │   ├── prisma.ts
│   │   ├── auth.ts
│   │   ├── xp.ts
│   │   ├── anamnesis.ts
│   │   ├── achievements.ts
│   │   └── utils.ts
│   ├── hooks/
│   ├── store/
│   ├── i18n/
│   │   ├── pt.json
│   │   └── en.json
│   └── types/
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
├── .env.example
├── next.config.ts
├── tailwind.config.ts
└── middleware.ts
```

---

## 13. API Routes / Endpoints

### Auth
```
POST /api/auth/[...nextauth]     NextAuth handler
POST /api/auth/register          Custom registration
POST /api/auth/anamnesis         Complete anamnesis
```

### Users & Profile
```
GET    /api/users/me
PATCH  /api/users/me
GET    /api/users/[username]
DELETE /api/users/me
GET    /api/users/me/export
```

### Workout
```
GET    /api/workout/programs
POST   /api/workout/programs
GET    /api/workout/sessions
POST   /api/workout/sessions
GET    /api/workout/sessions/active
PATCH  /api/workout/sessions/[id]/end
GET    /api/workout/prs
GET    /api/exercises
POST   /api/exercises
```

### Diet
```
GET    /api/diet/today
GET    /api/diet/history
POST   /api/diet/days/[date]/meals
POST   /api/diet/days/[date]/meals/[mealId]/items
DELETE /api/diet/days/[date]/meals/[mealId]/items/[itemId]
PATCH  /api/diet/days/[date]/water
GET    /api/food/search
POST   /api/food
```

### Cardio
```
POST   /api/cardio/sessions
GET    /api/cardio/sessions
```

### Rankings
```
GET    /api/ranking/global
GET    /api/ranking/strength
GET    /api/ranking/cardio
GET    /api/ranking/diet
GET    /api/ranking/friends
GET    /api/ranking/me
```

### Party
```
POST   /api/party
GET    /api/party/[code]
POST   /api/party/[id]/join
PATCH  /api/party/[id]/start
PATCH  /api/party/[id]/end
GET    /api/party/[id]/stream    (SSE endpoint)
```

### Subscriptions
```
GET    /api/subscriptions/plans
POST   /api/subscriptions/checkout
GET    /api/subscriptions/me
POST   /api/subscriptions/webhook
```

---

## 14. Roadmap

### Phase 1 — MVP (Months 0-3) [IN PROGRESS]
- Auth (email + Google OAuth via NextAuth)
- Anamnesis + goal calculation
- Dashboard with metrics
- Solo workout module
- Basic diet module (TACO DB)
- Cardio module
- XP system, levels, attributes
- User profile (avatar, banner)
- Global & friends rankings
- Friends system

### Phase 2 — Social & Monetization (Months 3-6)
- Party training (SSE real-time)
- Activity feed + reactions
- Full achievements system
- Streak system + notifications
- Stripe integration (VIP / VIP+ / PRO)
- GIF avatars/banners for VIP+
- Custom foods & recipes
- Data export + account deletion (LGPD)

### Phase 3 — Scale (Months 6-12)
- Mobile app (Expo / React Native)
- Wearables integration (Apple Health, Google Fit)
- Barcode scanner for foods
- Advanced analytics (trends, correlations)
- Personal trainer dashboard
- User challenges & duels
- Public API for partners

---

*QuestFit — PRD v1.0 • 2025 • Confidential*
