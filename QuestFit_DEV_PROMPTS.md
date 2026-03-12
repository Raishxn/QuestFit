# ⚔️ QuestFit — AI Dev Prompts
## Use these prompts in order in your AI IDE (Cursor, Windsurf, etc.)
## Cole esses prompts em ordem na sua IDE com IA (Cursor, Windsurf, etc.)

---

# ════════════════════════════════════════════
# PROMPT 01 — PROJECT SCAFFOLD
# ════════════════════════════════════════════

```
Create the complete initial scaffold for QuestFit — a gamified fitness and nutrition web platform with RPG mechanics. Use Next.js 14 App Router, TypeScript, Tailwind CSS, Prisma 5, and Neon (PostgreSQL serverless). The entire stack must be deployable on Vercel's free tier.

STACK:
- Framework: Next.js 14 (App Router) — handles both frontend and API Routes (serverless)
- Language: TypeScript 5 (strict mode)
- Database: Neon (PostgreSQL serverless) via Prisma 5
- Auth: NextAuth.js v5 (credentials + Google OAuth)
- Styling: Tailwind CSS 3 + shadcn/ui
- State: Zustand (theme + user session)
- Data Fetching: TanStack Query v5
- Forms: React Hook Form + Zod
- Animations: Framer Motion
- Charts: Recharts
- i18n: next-intl (PT-BR + EN-US)
- Real-time: Server-Sent Events (SSE) — NOT Socket.IO (incompatible with Vercel serverless)
- Deployment: Vercel (free tier)
- Package manager: pnpm

FILES TO GENERATE:

Root:
- package.json with all dependencies listed above
- pnpm-lock.yaml (generate via pnpm install)
- tsconfig.json (strict: true, paths: {"@/*": ["./src/*"]})
- .gitignore (node_modules, .env.local, .next, .vercel)
- .env.example with: DATABASE_URL, NEXTAUTH_URL, NEXTAUTH_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, NEXT_PUBLIC_APP_URL
- next.config.ts with: next-intl plugin, image domains config, security headers (X-Frame-Options: DENY, X-Content-Type-Options: nosniff, Referrer-Policy: strict-origin-when-cross-origin, HSTS)
- middleware.ts: protect all (dashboard) routes with NextAuth, redirect unauthenticated to /login, redirect authenticated from /login and /register to /home
- tailwind.config.ts with CSS variable tokens: bg-base, bg-surface, bg-elevated, text-primary, text-secondary, text-muted, accent-primary, accent-secondary, accent-muted, success, warning, danger, attr-str, attr-end, attr-vit, attr-agi

src/app/layout.tsx:
  - Inline script in <head> for anti-flash theme: reads localStorage key "qf-theme", applies data-theme to <html>. Default: "dark-red"
  - Google Fonts: Rajdhani (600,700), Inter (400,500,600), JetBrains Mono (400,700)
  - SessionProvider from next-auth/react
  - QueryClientProvider from @tanstack/react-query
  - data-theme attribute initialized via script (no FOUC)

src/app/globals.css — 6 themes via CSS Custom Properties:
  [data-theme="dark-red"]:   --bg-base:#0E0A0A, --bg-surface:#1A1010, --bg-elevated:#261818, --text-primary:#F5F0EE, --text-secondary:#B8A9A5, --text-muted:#7A6460, --accent-primary:#DC2626, --accent-secondary:#EF4444, --accent-muted:#3D1212, --accent-glow:rgba(220,38,38,0.35), --border-subtle:rgba(245,240,238,0.08), --border-strong:rgba(245,240,238,0.16)
  [data-theme="dark-orange"]: --bg-base:#0E0C09, --bg-surface:#1A1408, --accent-primary:#EA580C, --accent-secondary:#F97316, --accent-muted:#3D1A05, --accent-glow:rgba(234,88,12,0.35)
  [data-theme="dark-gold"]:   --bg-base:#0E0C07, --bg-surface:#1A1606, --accent-primary:#CA8A04, --accent-secondary:#EAB308, --accent-muted:#3D2A05, --accent-glow:rgba(202,138,4,0.35)
  [data-theme="light-red"]:   --bg-base:#FAFAF9, --bg-surface:#FFFFFF, --bg-elevated:#FEF2F2, --text-primary:#1C0A0A, --text-secondary:#6B4040, --text-muted:#9A7070, --accent-primary:#DC2626, --accent-muted:#FEE2E2, --border-subtle:rgba(28,10,10,0.08), --border-strong:rgba(28,10,10,0.18)
  [data-theme="light-orange"]: light bg + orange accent
  [data-theme="light-gold"]:   light bg + gold accent
  :root (all themes): --attr-str:#DC2626, --attr-end:#2563EB, --attr-vit:#16A34A, --attr-agi:#EAB308
  --success:#16A34A, --warning:#D97706, --danger:#DC2626, --info:#2563EB
  Typography scale: --text-xs through --text-hero (0.75rem to 3.5rem)

src/app/(auth)/layout.tsx: centered layout, no sidebar/nav
src/app/(auth)/login/page.tsx: email/password form + Google OAuth button + link to register
src/app/(auth)/register/page.tsx: name, email, password form

src/app/(dashboard)/layout.tsx:
  - Sidebar (desktop 260px): logo + nav links (Home, Workout, Diet, Cardio, Ranking, Profile, Settings)
  - Mobile: bottom navigation bar with 5 icons (Home, Workout, Diet, Ranking, Profile)
  - Topbar: streak badge + XP bar + avatar + notifications bell

src/app/(dashboard)/home/page.tsx: placeholder with "Dashboard coming soon"

src/i18n/pt.json and en.json: base UI strings (nav labels, common actions, auth pages)

src/lib/prisma.ts: Prisma client singleton (reuse in dev, prevent exhausting connections in serverless)

src/store/theme.ts: Zustand store with mode (dark|light), color (red|orange|gold), computed theme string. Persist to localStorage key "qf-theme". Sync with PATCH /api/users/me on change with 1s debounce.

src/store/user.ts: Zustand store mirroring NextAuth session data for quick access.

.github/workflows/ci.yml: on push to main and PRs — pnpm install, lint, type-check, build (no test step yet)
vercel.json: empty config (Vercel auto-detects Next.js)
```

---

# ════════════════════════════════════════════
# PROMPT 02 — PRISMA SCHEMA + NEON SETUP
# ════════════════════════════════════════════

```
Create the complete Prisma schema for QuestFit and configure it for Neon (PostgreSQL serverless).

DATABASE CONFIG in prisma/schema.prisma:
  generator client { provider = "prisma-client-js" }
  datasource db { provider = "postgresql", url = env("DATABASE_URL") }

MODELS TO CREATE (with all fields, types, relations, and indexes):

User: id(cuid), email(unique), username(unique), passwordHash?, name, googleId?(unique), role(default "user"), status(default "active"), plan(default "free"), planExpiresAt?, stripeCustomerId?(unique), avatarUrl?, avatarIsGif(false), bannerUrl?, bannerIsGif(false), avatarBorderStyle(default "default"), nameColor(default "default"), customTitle?, bio?(VarChar 160), locale(default "pt"), weightUnit(default "kg"), theme(default "dark-red"), emailVerified(false), xp(0), level(1), className(default "Iniciante"), specialization?, strAttr(1), endAttr(1), vitAttr(1), agiAttr(1), streak(0), lastActivityDate?, anamnesisComplete(false), preferences(Json "{}"), privacySettings(Json "{}"), createdAt, updatedAt — indexes: email, username, plan+planExpiresAt

Anamnesis, WorkoutProgram, WorkoutDay, PlannedExercise, Exercise, WorkoutSession, ExerciseLog, SetLog, PersonalRecord, PartySession, PartyMember, PartyMessage, DietDay, Meal, MealItem, Food, Recipe, RecipeItem, CardioSession, XPTransaction, Achievement, UserAchievement, Friendship, FeedActivity, FeedReaction, Subscription, Notification, RefreshToken, EmailVerification, PasswordReset, ModerationReport, UserSuspension

(Full schema details are in schema.prisma file in this repository)

After creating the schema:
1. Run: npx prisma migrate dev --name init
2. Create prisma/seed.ts with:
   - 50 common exercises (with muscleGroup, equipment, type fields populated)
   - All 20 achievements from the PRD (key, name, nameEn, description, descriptionEn, iconEmoji, xpReward, category)
3. Add to package.json: "prisma": { "seed": "ts-node --compiler-options {\"module\":\"CommonJS\"} prisma/seed.ts" }
4. Run: npx prisma db seed

Neon-specific optimization in src/lib/prisma.ts:
  - Use global singleton pattern to avoid exhausting connections in serverless
  - Add connection pool size hint via URL parameter: ?connection_limit=5
```

---

# ════════════════════════════════════════════
# PROMPT 03 — AUTHENTICATION (NextAuth v5)
# ════════════════════════════════════════════

```
Implement complete authentication for QuestFit using NextAuth.js v5 with Prisma adapter.

FILES TO CREATE/MODIFY:

src/lib/auth.ts — NextAuth config:
  Providers:
    1. Credentials provider:
       - Validate email + password
       - Hash comparison with bcrypt (cost 12)
       - Return user object with id, email, name, username, plan, level, xp, avatarUrl, anamnesisComplete
       - Generic error message: "Invalid credentials" (never specify which field is wrong)
    2. Google OAuth provider:
       - Auto-link accounts by email if user exists
       - Create new user with random username from Google name + numeric suffix if new
  Adapter: PrismaAdapter(prisma)
  Session strategy: "jwt"
  Callbacks:
    jwt: add user.id, plan, level, xp, username, anamnesisComplete to token
    session: expose token fields on session.user
  Pages: signIn: "/login", error: "/login"

src/app/api/auth/[...nextauth]/route.ts — NextAuth handler

src/app/api/auth/register/route.ts — POST:
  Body: { name, email, password, username }
  Validations (Zod):
    - email: valid email format
    - password: min 8 chars, 1 uppercase, 1 lowercase, 1 number
    - username: 3-20 chars, alphanumeric + underscores only, no spaces
    - name: 2-50 chars
  Logic:
    1. Check email uniqueness → 409 if exists
    2. Check username uniqueness → 409 if exists
    3. Hash password with bcrypt(12)
    4. Create User record in Prisma
    5. Create EmailVerification token (UUID v4, TTL 24h) — skip sending email in MVP
    6. Return { userId, message: "Account created" } — 201
    7. DO NOT auto-login (user must login separately)

src/app/api/auth/anamnesis/route.ts — POST (requires auth):
  Body: { biologicalSex, birthDate, heightCm, weightKg, bodyFatPercent?, waistCm?, hipCm?, armCm?, goal, activityLevel, dietaryPreferences[], medicalConditions[] }
  Validations:
    - weightKg: min 30, max 500
    - heightCm: min 100, max 250
    - birthDate: user must be ≥ 13 years old
  Logic:
    1. Calculate BMR (Mifflin-St Jeor), TDEE (× activity factor), target calories, macros, BMI
    2. Save Anamnesis record
    3. Update User: anamnesisComplete = true
    4. Call addXP(userId, 200, "ANAMNESIS") — first-time bonus
    5. Return full anamnesis with calculated values

src/middleware.ts — route protection:
  Protected: /home, /workout/*, /diet/*, /cardio/*, /ranking/*, /profile/*, /settings/*
  Redirect anamnesis-incomplete users to /anamnesis (except /api/* routes)
  Public: /login, /register, /api/auth/*

Rate limiting for auth routes using in-memory Map (MVP) — upgrade to Redis later:
  - /api/auth/register: 5 requests / 15 min per IP
  - login attempts: 5 failures / 15 min per IP → 429 response
```

---

# ════════════════════════════════════════════
# PROMPT 04 — XP ENGINE & LEVEL SYSTEM
# ════════════════════════════════════════════

```
Implement the XP calculation engine and level system for QuestFit.

src/lib/xp.ts — XP Engine:

Constants:
  LEVEL_THRESHOLDS: [0, 1000, 3000, 7000, 15000, 30000, 60000]
  CLASS_NAMES_PT: ["Iniciante", "Aprendiz", "Guerreiro", "Veterano", "Elite", "Lendário", "Imortal"]
  CLASS_NAMES_EN: ["Newcomer", "Apprentice", "Warrior", "Veteran", "Elite", "Legendary", "Immortal"]
  DAILY_CAPS: { total: 1500, workout: 800, diet: 80, cardio: 300 }
  SESSION_CAPS: { workout: 500, cardio: 200 }
  SPECIALIZATION_MULTIPLIERS: { hercules: { workout: 1.15 }, hermes: { cardio: 1.15 }, apollo: { diet: 1.15 }, athena: { all: 1.10 } }

Functions to implement:

calculateLevel(totalXP: number): { level: number, className_pt: string, className_en: string, currentLevelXP: number, nextLevelXP: number, progressPercent: number }

getSpecializationMultiplier(specialization: string | null, source: XPSource): number
  - Returns the correct multiplier based on user's specialization and XP source
  - source: "workout" | "cardio" | "diet" | "other"
  - Athena applies to ALL sources

async addXP(userId: string, baseAmount: number, source: XPSource, refId?: string): Promise<{ xpAdded: number, leveledUp: boolean, newLevel?: number, newClass?: string }>
  - NEVER subtract XP (ignore if baseAmount <= 0)
  - Get user's specialization from DB
  - Apply specialization multiplier: floor(baseAmount * multiplier)
  - Check daily cap for this source from today's XPTransactions
  - If adding would exceed daily cap: add only the remaining allowed amount (silent cap, no error)
  - If total daily XP would exceed 1500: cap silently
  - Create XPTransaction (immutable, append-only)
  - Update User.xp
  - Recalculate level: if new level > old level → update User.level, User.className, return leveledUp: true
  - If leveled up: create Notification + FeedActivity(type: "level_up")

getDailyXPUsed(userId: string, source: XPSource, date: Date): Promise<number>
  - Sum XPTransactions for this user, source, and date

src/app/api/xp/daily/route.ts — GET:
  Returns today's XP breakdown by source for the authenticated user

Tests (src/lib/xp.test.ts):
  - calculateLevel boundary values: 999→level1, 1000→level2, 2999→level2, 3000→level3, 59999→level6, 60000→level7
  - addXP applies hercules ×1.15 multiplier correctly on workout source
  - addXP athena ×1.10 applies on all sources
  - addXP respects total daily cap of 1500 (silent)
  - addXP respects workout session cap of 500
  - addXP ignores negative amounts (does NOT subtract XP)
  - Two level-ups in one session returns highest new level
```

---

# ════════════════════════════════════════════
# PROMPT 05 — ANAMNESIS CALCULATIONS
# ════════════════════════════════════════════

```
Implement anamnesis calculation functions for QuestFit.

src/lib/anamnesis.ts:

calculateBMR(params: { sex: "male"|"female", weightKg: number, heightCm: number, ageYears: number }): number
  Formula Mifflin-St Jeor:
  Male:   10 × weight + 6.25 × height - 5 × age + 5
  Female: 10 × weight + 6.25 × height - 5 × age - 161
  Round to 2 decimal places.

ACTIVITY_FACTORS: { sedentary: 1.2, lightly_active: 1.375, moderately_active: 1.55, very_active: 1.725, athlete: 1.9 }

calculateTDEE(bmr: number, activityLevel: string): number

GOAL_ADJUSTMENTS: { fat_loss: 0.80, muscle_gain: 1.10, maintenance: 1.00, cardio: 1.00, health: 1.00 }

calculateTargetCalories(tdee: number, goal: string): number

calculateMacros(targetCalories: number, weightKg: number, goal: string): { proteinG: number, carbG: number, fatG: number }
  Protein: 2g × weight (fat_loss or muscle_gain) or 1.6g × weight (others)
  Fat: 25% of targetCalories ÷ 9
  Carbs: remaining ÷ 4
  All rounded to 1 decimal place.

calculateBMI(weightKg: number, heightCm: number): { bmi: number, category: string }
  Categories: underweight (<18.5), normal (18.5-24.9), overweight (25-29.9), obese (≥30)

calculateWaterGoalMl(weightKg: number): number
  35ml × weightKg

calculateAge(birthDate: Date): number

MICRO_GOALS by sex and age range (DRI values):
  Object with vitamin_d, vitamin_c, vitamin_b12, iron, calcium, magnesium, zinc, omega3, potassium, sodium_max
  Return correct values based on sex and calculated age.

calculateAllGoals(anamnesis input) → returns complete object with all calculated fields

Validations (throw descriptive errors):
  - weightKg < 30: "Weight must be at least 30kg"
  - heightCm < 100: "Height must be at least 100cm"
  - age < 13: "User must be at least 13 years old"
  - BMI < 10: "Impossible BMI — check height and weight"

Tests (src/lib/anamnesis.test.ts):
  - calculateBMR correct for male (80kg, 175cm, 30y) = known value
  - calculateBMR correct for female (60kg, 165cm, 25y) = known value
  - calculateBMI boundary values: 18.4→underweight, 18.5→normal, 24.9→normal, 25.0→overweight, 29.9→overweight, 30.0→obese
  - calculateTDEE uses correct multiplier per activity level (all 5 levels)
  - calculateTargetCalories fat_loss = TDEE × 0.80
  - Validates minimum age (12y → throws), weight (29kg → throws), height (99cm → throws)
```

---

# ════════════════════════════════════════════
# PROMPT 06 — WORKOUT MODULE (API + UI)
# ════════════════════════════════════════════

```
Implement the complete workout module for QuestFit — API routes and UI components.

API ROUTES:

src/app/api/workout/sessions/route.ts — GET + POST:
  GET: Return user's workout sessions (paginated, filter by status)
  POST: Start new session
    - Check for existing ACTIVE session → 409 if found: { error: "SESSION_ALREADY_ACTIVE", sessionId: existingId }
    - Set startedAt = new Date() SERVER-SIDE (ignore client value)
    - Return created session

src/app/api/workout/sessions/active/route.ts — GET:
  Return the user's current ACTIVE session with all exerciseLogs and setLogs

src/app/api/workout/sessions/[id]/route.ts — GET + PATCH:
  PATCH body: { action: "end" | "abandon" }
  If action "end":
    - Calculate totalVolumeKg (sum of all weightKg × reps in setLogs)
    - Calculate durationMinutes
    - Update status to "completed"
    - Call addXP for sets (2 XP each) + bonus if ≥ 3 exercises completed
    - Check if Party bonus applies (≥ 2 members completed)
    - Update STR attribute: floor(accumulated_volume / 5000), capped at 100
    - Trigger achievement checks asynchronously (use setTimeout 0ms for MVP, BullMQ in Phase 2)
    - Return summary: { durationMinutes, totalVolumeKg, totalSets, xpGained, prsBreaked, leveledUp, newLevel?, newAchievements[] }
  If action "abandon": status = "ABANDONED", no XP, no attribute updates

src/app/api/workout/sessions/[id]/exercises/route.ts — POST:
  Add exercise to active session

src/app/api/workout/sessions/[id]/exercises/[exerciseId]/sets/route.ts — POST:
  Add set to exercise log
  Validations: reps max 1000, weightKg max 1000, weightKg min 0 (calisthenics)
  Check PR: compare (weightKg × reps) with user's PersonalRecord for this exercise
  For calisthenics (weightKg = 0): compare reps only
  If PR broken: update PersonalRecord, mark SetLog.isPR = true, create Notification

src/app/api/exercises/route.ts — GET:
  Query params: q (search), muscle, equipment, type
  Return public + user's custom exercises

UI COMPONENTS:

src/components/workout/WorkoutSetRow.tsx:
  Props: exerciseLog, onSetComplete
  Large touch-friendly inputs for mobile
  Displays: exercise name, set number, weight input (with +/- buttons), reps input (with +/- buttons), RPE selector (optional)
  Shows golden PR badge "🏆 PR" with flash animation when isPR = true (framer-motion spring)
  On submit: call POST .../sets API, update local state optimistically

src/components/workout/ActiveWorkoutOverlay.tsx:
  Fixed bottom sheet on mobile / right panel on desktop
  Current exercise + set counter
  Rest timer (countdown with vibration on mobile)
  "End Workout" button → confirmation modal → calls end API → shows summary

src/components/workout/WorkoutSummaryModal.tsx:
  Shows after workout ends: duration, volume, XP gained, PRs broken
  Level-up animation if leveledUp = true (full-screen hexagon animation)
  Shares to feed option

src/app/(dashboard)/workout/new/page.tsx:
  Exercise search (autocomplete from /api/exercises)
  Add exercises, configure sets
  Start session button
  Handle 409 (existing session) with modal to resume or discard previous session
```

---

# ════════════════════════════════════════════
# PROMPT 07 — DIET MODULE
# ════════════════════════════════════════════

```
Implement the complete diet/nutrition module for QuestFit.

API ROUTES:

src/app/api/diet/today/route.ts — GET:
  Return today's DietDay (create if not exists) with all meals and items
  Include progress vs. Anamnesis targets: caloriesPercent, proteinPercent, carbPercent, fatPercent
  User's timezone from User.preferences.timezone or default to "America/Sao_Paulo"

src/app/api/diet/days/[date]/meals/route.ts — POST:
  Create meal for date. Validate date not older than 7 days (Free) or 30 days (VIP+/PRO)

src/app/api/diet/days/[date]/meals/[mealId]/items/route.ts — POST + DELETE:
  POST: Add food item to meal. Auto-recalculate DietDay totals.
  DELETE: Remove item. Auto-recalculate DietDay totals.
  Rate limit: max 20 items per user per day (return 429 if exceeded)
  On add: addXP(userId, 5, "DIET", mealId) if first item in meal (max 4 meals × 5XP = 20XP/day)

src/app/api/diet/days/[date]/water/route.ts — PATCH:
  Body: { addMl: number }
  Add water to DietDay.totalWaterMl

src/app/api/food/search/route.ts — GET?q=&lang=:
  1. Search in Food table (source: "taco") — case-insensitive ILIKE
  2. If < 3 results: fetch from Open Food Facts API: https://world.openfoodfacts.org/cgi/search.pl?search_terms={q}&json=1&page_size=10
  3. Cache results in-memory for 5 min (MVP) — upgrade to Redis later
  4. Return unified format: { id, name, calories, proteinG, carbsG, fatG, source, isVerified }

src/app/api/food/route.ts — POST:
  Create custom food (visible only to creator)
  Validate: calories ≤ 900/100g, proteinG ≤ 100g/100g (anti-abuse)

Daily goal check (cron via Vercel Cron Jobs — vercel.json):
  src/app/api/cron/diet-goals/route.ts — GET (called by Vercel Cron at 23:00 BRT = 02:00 UTC):
  For each active user with today's DietDay:
    If totalCalories between targetCalories × 0.90 and targetCalories × 1.10: addXP(20, "DIET")
    If all macros within ±15% of target: addXP(30, "DIET") additional
    Update DietDay.goalMet + macrosGoalMet
    Update VIT attribute: floor(total_goal_days / 3)

Add to vercel.json: { "crons": [{ "path": "/api/cron/diet-goals", "schedule": "0 2 * * *" }] }
Protect cron route with CRON_SECRET header check.

UI COMPONENTS:

src/components/diet/MacroRing.tsx:
  Recharts PieChart (donut) with 3 arcs: protein (blue --attr-end), carbs (yellow --attr-agi), fat (orange #EA580C)
  Total calories in center (JetBrains Mono font)
  Legend below: consumed/target for each macro

src/components/diet/MealAccordion.tsx:
  Collapsible meal section (breakfast, lunch, etc.)
  Shows: meal name, total kcal, macro summary (P:Xg C:Xg G:Xg)
  Lists food items with edit/delete buttons
  "+ Add item" button → opens food search modal

src/components/diet/FoodSearchModal.tsx:
  Search input with debounced API call (300ms)
  Results list with food name, source badge (TACO/Open Food Facts)
  Quantity input (grams) with portion calculator
  Auto-calculates macros for entered quantity

src/app/(dashboard)/diet/page.tsx:
  MacroRing at top
  Water progress bar: consumed/target with quick-add buttons (+200ml, +500ml)
  List of MealAccordions (breakfast through dinner)
  Micronutrient summary (top 3 most deficient)
```

---

# ════════════════════════════════════════════
# PROMPT 08 — DASHBOARD & PROFILE
# ════════════════════════════════════════════

```
Implement the main dashboard and user profile pages for QuestFit.

DASHBOARD (src/app/(dashboard)/home/page.tsx):

Fetch in parallel (TanStack Query):
  - GET /api/diet/today (calorie/macro data)
  - GET /api/users/me (XP, level, streak, attributes)
  - GET /api/ranking/friends?period=weekly&limit=5 (friend mini-ranking)
  - GET /api/feed?limit=5 (recent activity)
  - GET /api/workout/sessions?status=active (check for active session)

Components to render:

1. XP Level Bar (src/components/rpg/XPBar.tsx):
   Full-width bar with: level badge (hexagon), class name in Rajdhani, XP progress (JetBrains Mono)
   Spring animation on XP change

2. Streak Badge (src/components/rpg/StreakBadge.tsx):
   🔥 icon + streak count. Color: green if streak > 0, gray if 0.
   Warning indicator if no activity today (after 20:00)

3. StatCard grid (src/components/ui/StatCard.tsx):
   - Calories: consumed / target, progress bar with % (accent-primary color)
   - Macros mini: P / C / G compact bars
   - STR / END / VIT / AGI: each with colored bar and value
   
4. MacroRing (compact version for dashboard)

5. Friend Ranking mini-table: avatar, username, XP, position delta badge

6. Activity Feed (src/components/feed/FeedItem.tsx):
   Each item: avatar + activity text + time ago + reaction buttons (💪 🔥 👏 🎯)

If active session exists: show floating "Resume Workout" banner

PROFILE (src/app/(dashboard)/profile/[username]/page.tsx):

Fetch: GET /api/users/[username] — return 404 if not found or privacy = private

Layout:
  Banner (full width, GIF if avatarIsGif = true → use <img> not Next <Image>)
  Avatar with plan border (CSS conic-gradient for VIP+, glow for PRO)
  Username + class badge + specialization icon
  Stats row: total workouts | streak | global rank | achievement count
  
Attribute Bars (src/components/rpg/AttributeBar.tsx):
  ⚔️ STR  ████████░░░░  40/100
  🛡️ END  ██████░░░░░░  30/100
  💚 VIT  ████████████  60/100
  ⚡ AGI  ████░░░░░░░░  20/100
  Each bar in its attribute color, value in JetBrains Mono

Achievement badges (max 6 visible + "see all" link)
Public PRs: top 3 by volume

Own profile: show "Edit Profile" button → EditProfileModal
  EditProfileModal: avatar upload (circular crop), banner upload (3:1 crop), name, bio (160 chars), specialization selector (if level ≥ 3)
  If Free user tries GIF upload → toast "Upgrade to VIP to use GIFs"

Level-up screen (src/components/rpg/LevelUpScreen.tsx):
  Full-screen overlay: dark bg + floating ember particles (CSS animation)
  Old level hexagon → white flash → new level hexagon (larger)
  New class name in Rajdhani hero size
  "LEVEL UP!" text pulsing above
  Auto-close after 5s or on tap
  Triggered by leveledUp: true in workout/cardio/diet API responses
```

---

# ════════════════════════════════════════════
# PROMPT 09 — RANKINGS
# ════════════════════════════════════════════

```
Implement the rankings system for QuestFit.

API ROUTES:

src/app/api/ranking/global/route.ts — GET?period=weekly|monthly|alltime&page=1&limit=50:
  Rank users by XP gained in period (sum XPTransactions)
  Free users: only return their position if in top 100; otherwise { rank: "100+", xp: X }
  VIP: top 500
  VIP+/PRO: full ranking with exact position
  Return: { rankings: [{ rank, userId, username, avatarUrl, className, xp, delta }], userPosition: { rank, xp } }
  Cache in-memory for 5 min (refresh on workout/diet/cardio completion)

src/app/api/ranking/friends/route.ts — GET?period=weekly|alltime:
  Filter by user's accepted friendships
  Always return full list (no plan restrictions for friend ranking)

src/app/api/ranking/me/route.ts — GET:
  Return user's position across all ranking types

UI COMPONENTS:

src/components/ranking/Podium.tsx:
  #2 left (silver), #1 center bigger (gold + animated glow), #3 right (bronze)
  Avatar, username, class, XP value
  Mobile: vertical stack

src/components/ranking/RankingTable.tsx:
  Row: rank number | avatar | username + plan badge | class | XP value | delta badge (↑3 green or ↓2 red)
  Current user's row: accent-muted background + accent-primary border + "→ You" / "→ Você" label
  Free plan blur/lock for positions beyond their limit with upgrade CTA

src/app/(dashboard)/ranking/page.tsx:
  Tabs: XP Global | Strength | Cardio | Diet | Friends
  Period toggle: Weekly | Monthly | All Time (where applicable)
  Podium for top 3
  RankingTable for rest
  Skeleton loading state
```

---

# ════════════════════════════════════════════
# PROMPT 10 — CARDIO MODULE
# ════════════════════════════════════════════

```
Implement the cardio module for QuestFit.

src/lib/cardio.ts:
  MET_VALUES: { running_light: 7, running_moderate: 10, running_intense: 13, cycling_light: 6, cycling_moderate: 9, swimming: 7, walking: 3.5, elliptical: 5, rowing: 7, jump_rope: 10, other: 5 }
  
  calculateCaloriesByMET(met: number, weightKg: number, durationMinutes: number): number
    calories = MET × weight × (duration / 60)
  
  calculateCaloriesByHeartRate(avgHeartRate: number, weightKg: number, ageYears: number, durationMinutes: number): number
    Keytel formula: ((-55.0969 + (0.6309 × HR) + (0.1988 × weight) + (0.2017 × age)) / 4.184) × duration
  
  calculateXP(durationMinutes: number): number
    If < 10 min: return 0
    Return 15 + durationMinutes (cap at 200)

API ROUTES:

src/app/api/cardio/sessions/route.ts — GET + POST:
  POST body: { type, subtype?, durationMinutes, distanceKm?, avgHeartRate?, notes?, startedAt? }
  Validate: durationMinutes max 720 (12h anti-abuse)
  Set startedAt = server time (ignore client value)
  Calculate caloriesBurned (use heart rate formula if avgHeartRate provided, else MET)
  Call addXP if durationMinutes ≥ 10
  Update END attribute: floor(total_cardio_minutes / 300), capped at 100
  Update AGI attribute (if running/cycling): floor(1 / avg_pace_30d * 10) from last 30 days

UI COMPONENTS:

src/components/cardio/CardioSessionForm.tsx:
  Activity type selector (icons: 🏃 🚴 🏊 🚶 etc.)
  Duration input (HH:MM or minutes)
  Optional: distance, heart rate, notes
  Calorie preview (updates as user types)
  Submit → creates session + shows XP gained toast

src/components/cardio/CardioSessionCard.tsx:
  Session history card: type icon, duration, distance (if set), calories, XP gained, date

src/app/(dashboard)/cardio/page.tsx:
  "Log Session" button → opens CardioSessionForm modal
  END and AGI attribute bars (current values)
  Recent sessions list (last 10)
  Weekly cardio minutes bar chart (Recharts BarChart)
```

---

# ════════════════════════════════════════════
# PROMPT 11 — THEME SYSTEM & SETTINGS
# ════════════════════════════════════════════

```
Implement the theme system and settings pages for QuestFit.

src/components/settings/ThemeSwitcher.tsx:
  3 color circles (red #DC2626, orange #EA580C, gold #CA8A04) — clickable
  Dark/Light mode toggle (moon/sun icon)
  Live preview: changes applied instantly to document.documentElement.setAttribute("data-theme", theme)
  Persists to localStorage "qf-theme" and syncs to PATCH /api/users/me (debounced 1s)

src/app/(dashboard)/settings/page.tsx:
  6 tabs using shadcn/ui Tabs component:

  Tab "Account" / "Conta":
    Edit name, username (check availability on blur)
    Change password (current + new + confirm)
    Link/unlink Google account
    Danger zone: Export Data button (GET /api/users/me/export), Delete Account button (confirmation modal with 7-day grace period warning)

  Tab "Appearance" / "Aparência":
    ThemeSwitcher component
    Toggle: reduce animations (prefers-reduced-motion)
    Toggle: level-up sound effects
    Language selector: PT-BR | EN-US (saves to User.locale + next-intl cookie)
    Weight unit: kg | lb

  Tab "Fitness" / "Treino e Nutrição":
    View and manually adjust macro/calorie goals (±30% of calculated values)
    Warning: "Manual adjustments override calculated values"
    "Redo Anamnesis" button → navigates to /anamnesis with prefilled current values

  Tab "Notifications" / "Notificações":
    Toggle checkboxes: streak risk alerts, PR notifications, friend requests, party invites, level-up, achievement unlocked

  Tab "Privacy" / "Privacidade":
    Profile visibility: Public | Friends only | Private
    Show/hide: workout history, PRs, achievements, activity status

  Tab "Plan" / "Plano":
    Current plan badge + renewal date
    Feature comparison (what they have vs what next tier adds)
    "Upgrade" button → /upgrade
    "Manage subscription" link (Stripe Customer Portal — Phase 2)

src/app/upgrade/page.tsx:
  4 plan cards: Free (current), VIP R$14.90, VIP+ R$29.90 (⭐ Popular badge), PRO R$59.90
  Monthly/Yearly toggle (yearly = 20% off)
  Feature list per plan
  "Subscribe" button (Phase 2: connects to Stripe checkout)
  Fair play notice: "Plans never affect XP, rankings or achievements — purely cosmetic"
```

---

## EXECUTION ORDER / ORDEM DE EXECUÇÃO

```
01 → Project Scaffold (Next.js 14, Tailwind, Prisma, env vars, theme system)
02 → Prisma Schema + Neon setup + seed data
03 → Authentication (NextAuth v5, register, anamnesis middleware)
04 → XP Engine + Level System
05 → Anamnesis Calculations (BMR, TDEE, macros, BMI)
06 → Workout Module (API + UI)
07 → Diet Module (API + UI + cron job)
08 → Dashboard + Profile
09 → Rankings
10 → Cardio Module
11 → Theme System + Settings
-- After MVP is live --
12 → Party System (SSE real-time)
13 → Activity Feed + Reactions
14 → Achievements System (full)
15 → Stripe Integration (VIP/VIP+/PRO)
16 → LGPD: Data Export + Account Deletion
17 → Security Hardening + Tests
```

---

## IMPORTANT VERCEL NOTES / NOTAS IMPORTANTES VERCEL

```
1. All API Routes must be serverless-compatible:
   - No persistent in-memory state between requests
   - Database connections via Prisma with connection pooling
   - Use Neon's pooled connection URL (PgBouncer) for API Routes in production

2. Real-time (Party): Use Server-Sent Events (SSE) NOT Socket.IO
   - SSE via ReadableStream in Next.js API Route
   - Vercel supports SSE with max 25s connection on Hobby plan (sufficient for workout updates)

3. Cron Jobs: Use Vercel Cron (free tier: 2 cron jobs)
   - /api/cron/diet-goals → daily at 23:00 BRT (02:00 UTC)
   - Protect with CRON_SECRET env var

4. Images/Uploads: 
   - Phase 1: Use Next.js public folder or external URL (skip uploads in MVP)
   - Phase 2: Vercel Blob (free: 1GB storage, 1GB bandwidth/month)

5. Neon Free Tier Limits:
   - 0.5 GB storage
   - 190 compute hours/month (auto-suspend after 5 min idle — add ?connect_timeout=10 to URL)
   - 1 project, 1 database
   - Solution: add ?sslmode=require&connect_timeout=10&pool_timeout=10 to DATABASE_URL
```

---

*QuestFit — AI Dev Prompts v1.0 • 2025*
