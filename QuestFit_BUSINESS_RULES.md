# ⚙️ QuestFit — Business Rules / Regras de Negócio
## XP, Training, Diet, Cardio, Subscriptions & Edge Cases

**Version / Versão: 1.0 • 2025**

---

## 1. XP System / Sistema de XP

### 1.1 Sources & Calculations / Fontes e Cálculos

**Workout / Treino:**
- Each set completed with weight AND reps logged: +2 XP
- Full workout (≥ 3 exercises, all sets done): +30 XP bonus
- Party workout complete (≥ 2 members finished): +50 XP bonus (additional to normal bonus)
- Specialization XP: Hercules users receive ×1.15 on strength workouts
- Cap per workout session: 500 XP max

**Diet / Dieta:**
- Meal logged (≥ 1 item with macros): +5 XP per meal, max 4 meals/day = 20 XP
- Day with calorie goal met (±10% of target): +20 XP (once per day, checked at 23:00 user time)
- Day with all macros on target (±15% each): +30 XP (once per day)
- Specialization XP: Apollo ×1.15 on diet XP

**Cardio:**
- Full session (minimum 10 minutes): +15 XP flat + 1 XP per minute
- Example: 45min run = 15 + 45 = 60 XP
- Specialization XP: Hermes ×1.15 on cardio XP
- Cap per cardio session: 200 XP

**General / Geral:**
- First login of day: +5 XP
- 7-day streak: +100 XP (once per complete streak)
- 30-day streak: +500 XP
- Anamnesis complete: +200 XP (once per account)
- Achievement unlocked: variable XP per achievement
- Weekly workout goal met: +150 XP (based on frequency set in anamnesis)

**Daily Caps / Caps Diários:**
- Total daily XP max: 1,500 XP (silent cap — no notification)
- Workout daily XP: 800 XP
- Diet daily XP: 80 XP
- Cardio daily XP: 300 XP

### 1.2 XP is Never Subtracted / XP Nunca é Subtraído

The system is strictly append-only. Fraud is handled by account suspension, never by XP removal. XPTransaction records are immutable.

### 1.3 Specialization Multipliers / Multiplicadores

Applied at calculation time, before saving to XPTransaction:
```
xp_final = floor(xp_base × multiplier)
```
Athena (+10% everything): applied on XP base from any source.

### 1.4 RPG Attributes / Atributos RPG (scale 1–100)

**STR (Strength / Força):**
```
STR = min(100, floor(total_volume_kg_accumulated / 5000))
```

**END (Endurance / Resistência):**
```
END = min(100, floor(cardio_minutes_accumulated / 300))
```

**VIT (Vitality / Vitalidade):**
```
VIT = min(100, floor(calorie_goal_days_met / 3))
```

**AGI (Agility / Agilidade):**
```
AGI = min(100, floor(1 / avg_pace_min_km_last_30d × 10))
```
Calculated only for users with cardio in last 30 days.

---

## 2. Workout / Treino

### 2.1 Session Start / Início de Sessão
- `startedAt` set server-side (client value ignored)
- Only one active session allowed at a time
- Attempting second active session: return 409 with suggestion to end previous
- Standalone workout: at least 1 exercise to end
- Program workout: can end without completing all exercises (partial)

### 2.2 Set Logging / Registro de Séries
- Minimum for valid set: weight (can be 0 for calisthenics) + reps (min 1)
- Max reps accepted per set: 1,000 (anti-abuse validation)
- Max weight accepted: 1,000 kg (anti-abuse validation)
- PR check on set creation: compare with user's PersonalRecord for that exercise
- PR = max `weightKg × reps` logged for the exercise

### 2.3 Personal Records
- PR calculated by: `volume = weightKg × reps`
- For calisthenics (weightKg = 0): PR by max reps only (not volume)
- Tie in volume: keep most recent as current PR
- PR updated immediately on set log (no need to end workout)
- On PR update: create notification + feed activity `pr_broken`
- Full PR history preserved (never delete old PRs)

### 2.4 Session End Summary
```json
{
  "durationMinutes": 45,
  "totalVolumeKg": 4800,
  "totalSets": 24,
  "xpGained": 142,
  "prsBreaked": 2,
  "leveledUp": false,
  "newAchievements": []
}
```

### 2.5 Abandoned Sessions
- No heartbeat for 4 hours → session marked `ABANDONED`
- Abandoned sessions do NOT generate XP
- On reopening with ABANDONED session: modal asking to resume or discard

### 2.6 Plan Limits

| Feature | Free | VIP | VIP+ | PRO |
|---------|------|-----|------|-----|
| Saved programs | 2 | 5 | 15 | ∞ |
| Custom exercises | 10 | 30 | 100 | ∞ |
| Workout history | 30 days | 90 days | 1 year | ∞ |
| Active parties | 1 | 2 | 5 | ∞ |

---

## 3. Diet / Dieta

### 3.1 Meal Logging
- Each diet day is a `DietDay` entity with `date` (date only, no time)
- `date` generated server-side based on user's timezone (saved in preferences)
- Cannot create/edit meals older than 7 days (Free) or 30 days (VIP+/PRO)
- Min quantity: 0.1g/ml
- Max quantity per item: 10,000g (anti-abuse)
- Deleted item: immediately recalculate DietDay totals

### 3.2 Goal Calculation
- Goals auto-recalculated on anamnesis update
- User can manually adjust goals (±30% of calculated values) in Settings
- Manual adjustment overrides calculated values (stored in `User.preferences.customGoals`)

### 3.3 Daily Goal Check (Vercel Cron)
Daily at 23:00 user time (02:00 UTC cron for Brazil):
1. Check if `DietDay.date === today`
2. If `totalCalories` between `targetCalories × 0.90` and `targetCalories × 1.10`: credit +20 XP
3. If all macros within ±15%: credit +30 XP additional
4. Update `DietDay.goalMet` and `macrosGoalMet`
5. Trigger achievement check

### 3.4 Water Tracking
- Logged in ml per entry (not per day directly)
- Accumulates in `DietDay.totalWaterMl`
- Default target: 35ml × weight_kg (from anamnesis)
- Achievement `hydration`: 14 consecutive days with ≥ 80% water goal met

### 3.5 Food Search
1. First search: TACO local DB (PostgreSQL, ~2,000 foods)
2. Second search: Open Food Facts API (if not found locally or user is in EN mode)
3. Results cached in-memory for 5min (MVP) — Redis in Phase 2
4. Custom user food: only visible to its creator
5. Public recipe: any user can add it to a meal as if it were a food item

---

## 4. Cardio

### 4.1 Cardio Session
- `startedAt` set server-side
- Minimum duration for XP: 10 minutes
- Manual session (no timer): user informs duration after the fact (max 720 min / 12h)
- Timer session: user starts and ends manually

### 4.2 Calorie Estimation
MET formula (use weight from most recent anamnesis):
```
calories = MET × weight_kg × (durationMinutes / 60)
```

MET by type: running_light=7, running_moderate=10, running_intense=13, cycling_light=6, cycling_moderate=9, swimming=7, walking=3.5, elliptical=5, rowing=7, jump_rope=10, other=5

If user provides average heart rate, use Keytel formula:
```
calories = ((-55.0969 + (0.6309 × HR_avg) + (0.1988 × weight_kg) + (0.2017 × age)) / 4.184) × duration_min
```

---

## 5. Streak System

### 5.1 Definition
A day counts toward streak if user completed at least ONE of:
- Workout (status: completed)
- Cardio session (minimum 10 minutes)
- All main meals logged (lunch + dinner)

### 5.2 Maintenance
- Streak increments once per day
- Breaks if an entire day passes with no qualifying activity
- Grace period: 1 use per week (prevent break on forgotten day)
- Notifications: at 20:00 (risk warning) and 22:00 (final alert) in user's timezone

---

## 6. Party System

### 6.1 Creation & Joining
- Leader creates Party with unique 6-character alphanumeric code
- Code expires after 24h if nobody joins or party doesn't start
- Maximum 8 members
- Leader can set workout/program for the Party or each trains independently

### 6.2 XP Bonus
- +50 XP bonus credited only if ≥ 2 members mark workout as completed
- Bonus credited at workout end (not at party exit)
- Member who leaves before completing: no party bonus, keeps normal workout XP

### 6.3 Real-time Sync (Server-Sent Events)
Party updates sent via SSE (serverless-compatible):
- Update event on series completion: sends member snapshot
- Each member sees: others' current exercise, set count, accumulated XP, completion %
- Party chat: history kept while party is active (deleted 7 days after party ends)

---

## 7. Subscriptions & Plans

### 7.1 Permission Validation
Plan permission check done in Next.js middleware/API Route, consulting `User.plan` + `User.planExpiresAt`:
```typescript
// If planExpiresAt < now → user treated as Free
// If planExpiresAt === null → active plan (no manual expiration)
```

### 7.2 Upgrade/Downgrade Rules

**Immediate upgrade:** As soon as payment confirmed via Stripe webhook, `User.plan` updated immediately.

**Downgrade (cancellation):**
- User cancels: `planExpiresAt` = end of current period, `cancelAtPeriodEnd = true`
- User keeps plan until `planExpiresAt`
- After expiry: plan changes to Free automatically via Vercel Cron job

**Data on downgrade to Free:**
- History beyond 30 days: not deleted, but inaccessible (403 on old queries)
- GIF profile: kept in storage but `avatarIsGif` = false (shows static frame)
- Programs beyond limit of 2: not deleted, become "archived" (user can delete manually)

### 7.3 Trial Period
- 7-day trial for VIP (requires credit card via Stripe SetupIntent)
- Cancellation during trial: no charge
- Only 1 trial per email lifetime (verified via Stripe)

### 7.4 Stripe Webhooks
Events processed:
- `checkout.session.completed`: activate plan
- `customer.subscription.updated`: update status/plan
- `customer.subscription.deleted`: mark as canceled
- `invoice.payment_failed`: notify user, mark `past_due`
- `invoice.payment_succeeded`: renew `planExpiresAt`

Idempotency: check `stripeEventId` before processing to prevent duplicate events.

---

## 8. Edge Cases

### 8.1 Workout

| Situation | Decision |
|-----------|----------|
| User closes app without ending workout | Session stays ACTIVE. On reopen: modal to resume or discard. No auto-XP. |
| Two devices with open workout session | Not allowed. New session on different device: ends previous automatically without XP. |
| User logs absurd sets (1000 reps × 1000kg) | Server validation: max reps 1000, max weight 1000kg. If exceeded: 400 Bad Request. |
| Deleted exercise in active session | Exercise marked `isDeleted: true` in DB, kept in old sessions. ExerciseLog maintains reference. |
| PR with calisthenics (weight = 0) | PR calculated by max reps only (volume = 0 would never be a PR otherwise). |

### 8.2 Diet

| Situation | Decision |
|-----------|----------|
| Food without macro data from external API | Save food with macros = 0, flag `isVerified: false`. Do not block registration. |
| User logs 50 meals on same day | Rate limit: max 20 meal items per day per user (XP anti-abuse). |
| Calorie goal met but dinner not logged | Check is at 23:00. If goal met with what was logged: XP granted. No penalty for partial logging. |
| Anamnesis without weight | Block — weight is required for BMR calculation. |
| Anamnesis with BMI < 10 (impossible for living human) | Validate: min weight 30kg, min height 100cm. |

### 8.3 Party

| Situation | Decision |
|-----------|----------|
| Leader leaves party without ending | Leadership transferred to oldest member. Notification sent to new leader. |
| Only 1 member completes workout | Party XP bonus not granted (needs ≥ 2). Normal workout XP is granted. |
| Member joins party but doesn't train anything | Can join and leave. Receives no party XP. |
| Party with expired code (24h) | Return 410 Gone. Suggest creating new party. |

### 8.4 Subscriptions

| Situation | Decision |
|-----------|----------|
| Duplicate Stripe webhook | Idempotency: check `stripeEventId` + timestamp before processing. |
| Downgrade with GIF on profile | GIF kept in Vercel Blob but `avatarIsGif` = false. On re-upgrade: automatically reactivated. |
| Payment fails (invoice.payment_failed) | 3-day grace period before switching to Free. Send 3 emails (D0, D1, D2). |
| Trial expired without cancellation | Stripe charges automatically. If charge fails: move to Free immediately. |

### 8.5 XP

| Situation | Decision |
|-----------|----------|
| Daily cap reached silently | No notification. XP calculated normally but discarded if it would exceed 1500/day. |
| Two level-ups in one session | Show only the final level-up (e.g., 2→4 shows "You reached Level 4"). |
| Achievement triggered but user already has it | Idempotent — check UserAchievement before creating. |
| Attribute reaches 100 | Stays at 100, continues accumulating volume/time (for stats), but never displayed above 100. |

---

*QuestFit — Business Rules v1.0 • 2025 • Confidential*
