import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ─────────────────────────────────────────────
// 50 Common Exercises
// ─────────────────────────────────────────────

const exercises = [
  // ── CHEST ──
  { name: "Supino Reto com Barra", nameEn: "Barbell Bench Press", muscleGroupPrimary: "chest", muscleGroupSecondary: ["triceps", "shoulders"], equipment: "barbell", type: "strength" },
  { name: "Supino Inclinado com Halteres", nameEn: "Incline Dumbbell Press", muscleGroupPrimary: "chest", muscleGroupSecondary: ["triceps", "shoulders"], equipment: "dumbbell", type: "strength" },
  { name: "Supino Declinado", nameEn: "Decline Bench Press", muscleGroupPrimary: "chest", muscleGroupSecondary: ["triceps"], equipment: "barbell", type: "strength" },
  { name: "Crucifixo com Halteres", nameEn: "Dumbbell Fly", muscleGroupPrimary: "chest", muscleGroupSecondary: ["shoulders"], equipment: "dumbbell", type: "strength" },
  { name: "Crossover na Polia", nameEn: "Cable Crossover", muscleGroupPrimary: "chest", muscleGroupSecondary: ["shoulders"], equipment: "cable", type: "strength" },
  { name: "Flexão de Braços", nameEn: "Push-Up", muscleGroupPrimary: "chest", muscleGroupSecondary: ["triceps", "shoulders"], equipment: "bodyweight", type: "calisthenics" },

  // ── BACK ──
  { name: "Puxada Frontal", nameEn: "Lat Pulldown", muscleGroupPrimary: "back", muscleGroupSecondary: ["biceps"], equipment: "cable", type: "strength" },
  { name: "Remada Curvada com Barra", nameEn: "Barbell Bent-Over Row", muscleGroupPrimary: "back", muscleGroupSecondary: ["biceps", "rear_delts"], equipment: "barbell", type: "strength" },
  { name: "Remada Unilateral com Halter", nameEn: "Single-Arm Dumbbell Row", muscleGroupPrimary: "back", muscleGroupSecondary: ["biceps"], equipment: "dumbbell", type: "strength" },
  { name: "Barra Fixa (Pull-Up)", nameEn: "Pull-Up", muscleGroupPrimary: "back", muscleGroupSecondary: ["biceps", "forearms"], equipment: "bodyweight", type: "calisthenics" },
  { name: "Remada no Cabo Sentado", nameEn: "Seated Cable Row", muscleGroupPrimary: "back", muscleGroupSecondary: ["biceps", "rear_delts"], equipment: "cable", type: "strength" },
  { name: "Levantamento Terra", nameEn: "Deadlift", muscleGroupPrimary: "back", muscleGroupSecondary: ["glutes", "hamstrings", "core"], equipment: "barbell", type: "strength" },

  // ── SHOULDERS ──
  { name: "Desenvolvimento com Halteres", nameEn: "Dumbbell Shoulder Press", muscleGroupPrimary: "shoulders", muscleGroupSecondary: ["triceps"], equipment: "dumbbell", type: "strength" },
  { name: "Desenvolvimento Militar", nameEn: "Overhead Barbell Press", muscleGroupPrimary: "shoulders", muscleGroupSecondary: ["triceps", "core"], equipment: "barbell", type: "strength" },
  { name: "Elevação Lateral", nameEn: "Lateral Raise", muscleGroupPrimary: "shoulders", muscleGroupSecondary: [], equipment: "dumbbell", type: "strength" },
  { name: "Elevação Frontal", nameEn: "Front Raise", muscleGroupPrimary: "shoulders", muscleGroupSecondary: [], equipment: "dumbbell", type: "strength" },
  { name: "Face Pull", nameEn: "Face Pull", muscleGroupPrimary: "shoulders", muscleGroupSecondary: ["rear_delts", "traps"], equipment: "cable", type: "strength" },

  // ── BICEPS ──
  { name: "Rosca Direta com Barra", nameEn: "Barbell Curl", muscleGroupPrimary: "biceps", muscleGroupSecondary: ["forearms"], equipment: "barbell", type: "strength" },
  { name: "Rosca Alternada com Halteres", nameEn: "Alternating Dumbbell Curl", muscleGroupPrimary: "biceps", muscleGroupSecondary: ["forearms"], equipment: "dumbbell", type: "strength" },
  { name: "Rosca Martelo", nameEn: "Hammer Curl", muscleGroupPrimary: "biceps", muscleGroupSecondary: ["forearms", "brachialis"], equipment: "dumbbell", type: "strength" },
  { name: "Rosca Scott", nameEn: "Preacher Curl", muscleGroupPrimary: "biceps", muscleGroupSecondary: [], equipment: "barbell", type: "strength" },

  // ── TRICEPS ──
  { name: "Tríceps Pulley", nameEn: "Cable Tricep Pushdown", muscleGroupPrimary: "triceps", muscleGroupSecondary: [], equipment: "cable", type: "strength" },
  { name: "Tríceps Testa", nameEn: "Skull Crusher", muscleGroupPrimary: "triceps", muscleGroupSecondary: [], equipment: "barbell", type: "strength" },
  { name: "Tríceps Francês com Halter", nameEn: "Overhead Dumbbell Tricep Extension", muscleGroupPrimary: "triceps", muscleGroupSecondary: [], equipment: "dumbbell", type: "strength" },
  { name: "Mergulho em Paralelas", nameEn: "Dip", muscleGroupPrimary: "triceps", muscleGroupSecondary: ["chest", "shoulders"], equipment: "bodyweight", type: "calisthenics" },

  // ── LEGS (QUADRICEPS) ──
  { name: "Agachamento Livre", nameEn: "Barbell Back Squat", muscleGroupPrimary: "quadriceps", muscleGroupSecondary: ["glutes", "hamstrings", "core"], equipment: "barbell", type: "strength" },
  { name: "Agachamento Frontal", nameEn: "Front Squat", muscleGroupPrimary: "quadriceps", muscleGroupSecondary: ["glutes", "core"], equipment: "barbell", type: "strength" },
  { name: "Leg Press 45°", nameEn: "Leg Press 45°", muscleGroupPrimary: "quadriceps", muscleGroupSecondary: ["glutes", "hamstrings"], equipment: "machine", type: "strength" },
  { name: "Cadeira Extensora", nameEn: "Leg Extension", muscleGroupPrimary: "quadriceps", muscleGroupSecondary: [], equipment: "machine", type: "strength" },
  { name: "Hack Squat", nameEn: "Hack Squat", muscleGroupPrimary: "quadriceps", muscleGroupSecondary: ["glutes"], equipment: "machine", type: "strength" },

  // ── LEGS (HAMSTRINGS / GLUTES) ──
  { name: "Stiff (Levantamento Terra Romeno)", nameEn: "Romanian Deadlift", muscleGroupPrimary: "hamstrings", muscleGroupSecondary: ["glutes", "back"], equipment: "barbell", type: "strength" },
  { name: "Mesa Flexora", nameEn: "Seated Leg Curl", muscleGroupPrimary: "hamstrings", muscleGroupSecondary: [], equipment: "machine", type: "strength" },
  { name: "Cadeira Flexora", nameEn: "Lying Leg Curl", muscleGroupPrimary: "hamstrings", muscleGroupSecondary: [], equipment: "machine", type: "strength" },
  { name: "Elevação Pélvica (Hip Thrust)", nameEn: "Hip Thrust", muscleGroupPrimary: "glutes", muscleGroupSecondary: ["hamstrings"], equipment: "barbell", type: "strength" },
  { name: "Búlgaro (Afundo)", nameEn: "Bulgarian Split Squat", muscleGroupPrimary: "glutes", muscleGroupSecondary: ["quadriceps", "hamstrings"], equipment: "dumbbell", type: "strength" },

  // ── CALVES ──
  { name: "Panturrilha em Pé", nameEn: "Standing Calf Raise", muscleGroupPrimary: "calves", muscleGroupSecondary: [], equipment: "machine", type: "strength" },
  { name: "Panturrilha Sentado", nameEn: "Seated Calf Raise", muscleGroupPrimary: "calves", muscleGroupSecondary: [], equipment: "machine", type: "strength" },

  // ── ABS / CORE ──
  { name: "Abdominal Crunch", nameEn: "Crunch", muscleGroupPrimary: "abs", muscleGroupSecondary: [], equipment: "bodyweight", type: "calisthenics" },
  { name: "Prancha Abdominal", nameEn: "Plank", muscleGroupPrimary: "abs", muscleGroupSecondary: ["core"], equipment: "bodyweight", type: "calisthenics" },
  { name: "Abdominal Infra na Barra", nameEn: "Hanging Leg Raise", muscleGroupPrimary: "abs", muscleGroupSecondary: ["hip_flexors"], equipment: "bodyweight", type: "calisthenics" },
  { name: "Abdominal com Roda", nameEn: "Ab Wheel Rollout", muscleGroupPrimary: "abs", muscleGroupSecondary: ["core", "shoulders"], equipment: "other", type: "calisthenics" },

  // ── TRAPS / FOREARMS ──
  { name: "Encolhimento com Barra", nameEn: "Barbell Shrug", muscleGroupPrimary: "traps", muscleGroupSecondary: [], equipment: "barbell", type: "strength" },
  { name: "Rosca de Punho", nameEn: "Wrist Curl", muscleGroupPrimary: "forearms", muscleGroupSecondary: [], equipment: "dumbbell", type: "strength" },

  // ── COMPOUND / FULL BODY ──
  { name: "Clean and Press", nameEn: "Clean and Press", muscleGroupPrimary: "full_body", muscleGroupSecondary: ["shoulders", "legs", "back"], equipment: "barbell", type: "strength" },
  { name: "Kettlebell Swing", nameEn: "Kettlebell Swing", muscleGroupPrimary: "full_body", muscleGroupSecondary: ["glutes", "hamstrings", "core"], equipment: "other", type: "strength" },
  { name: "Burpee", nameEn: "Burpee", muscleGroupPrimary: "full_body", muscleGroupSecondary: ["chest", "legs", "core"], equipment: "bodyweight", type: "calisthenics" },
  { name: "Turkish Get-Up", nameEn: "Turkish Get-Up", muscleGroupPrimary: "full_body", muscleGroupSecondary: ["shoulders", "core", "legs"], equipment: "other", type: "strength" },

  // ── MACHINE EXERCISES ──
  { name: "Peck Deck (Voador)", nameEn: "Pec Deck Machine", muscleGroupPrimary: "chest", muscleGroupSecondary: [], equipment: "machine", type: "strength" },
  { name: "Abdução de Quadril", nameEn: "Hip Abduction Machine", muscleGroupPrimary: "glutes", muscleGroupSecondary: [], equipment: "machine", type: "strength" },
  { name: "Adução de Quadril", nameEn: "Hip Adduction Machine", muscleGroupPrimary: "adductors", muscleGroupSecondary: [], equipment: "machine", type: "strength" },
  { name: "Pullover na Máquina", nameEn: "Machine Pullover", muscleGroupPrimary: "back", muscleGroupSecondary: ["chest"], equipment: "machine", type: "strength" },
];

// ─────────────────────────────────────────────
// 20 Achievements
// ─────────────────────────────────────────────

const achievements = [
  // ── WORKOUT ──
  { key: "first_workout", name: "Primeira Aventura", nameEn: "First Adventure", description: "Complete seu primeiro treino", descriptionEn: "Complete your first workout", xpReward: 50, category: "workout", iconEmoji: "⚔️" },
  { key: "workout_10", name: "Escudeiro Dedicado", nameEn: "Dedicated Squire", description: "Complete 10 treinos", descriptionEn: "Complete 10 workouts", xpReward: 100, category: "workout", iconEmoji: "🛡️" },
  { key: "workout_50", name: "Gladiador", nameEn: "Gladiator", description: "Complete 50 treinos", descriptionEn: "Complete 50 workouts", xpReward: 300, category: "workout", iconEmoji: "🏛️" },
  { key: "workout_100", name: "Lenda da Arena", nameEn: "Arena Legend", description: "Complete 100 treinos", descriptionEn: "Complete 100 workouts", xpReward: 500, category: "workout", iconEmoji: "👑" },
  { key: "first_pr", name: "Recorde Pessoal", nameEn: "Personal Record", description: "Quebre seu primeiro recorde pessoal", descriptionEn: "Break your first personal record", xpReward: 75, category: "workout", iconEmoji: "🏆" },

  // ── DIET ──
  { key: "first_meal", name: "Primeiro Banquete", nameEn: "First Feast", description: "Registre sua primeira refeição", descriptionEn: "Log your first meal", xpReward: 25, category: "diet", iconEmoji: "🍽️" },
  { key: "diet_goal_7", name: "Disciplina Nutricional", nameEn: "Nutritional Discipline", description: "Atinja a meta calórica por 7 dias", descriptionEn: "Hit calorie goal for 7 days", xpReward: 150, category: "diet", iconEmoji: "🥗" },
  { key: "macros_perfect_3", name: "Macros Perfeitos", nameEn: "Perfect Macros", description: "Todos os macros dentro da meta por 3 dias seguidos", descriptionEn: "All macros within target for 3 consecutive days", xpReward: 200, category: "diet", iconEmoji: "⚖️" },
  { key: "hydration_14", name: "Fonte da Vida", nameEn: "Fountain of Life", description: "Atinja 80% da meta de água por 14 dias consecutivos", descriptionEn: "Hit 80% water goal for 14 consecutive days", xpReward: 250, category: "diet", iconEmoji: "💧" },

  // ── CARDIO ──
  { key: "first_cardio", name: "Primeiros Passos", nameEn: "First Steps", description: "Complete sua primeira sessão de cardio", descriptionEn: "Complete your first cardio session", xpReward: 50, category: "cardio", iconEmoji: "🏃" },
  { key: "cardio_10km", name: "Maratonista Iniciante", nameEn: "Beginner Marathoner", description: "Acumule 10km de distância em cardio", descriptionEn: "Accumulate 10km of cardio distance", xpReward: 100, category: "cardio", iconEmoji: "🥇" },
  { key: "cardio_100km", name: "Ultramaratonista", nameEn: "Ultramarathoner", description: "Acumule 100km de distância em cardio", descriptionEn: "Accumulate 100km of cardio distance", xpReward: 500, category: "cardio", iconEmoji: "🏅" },
  { key: "cardio_1000min", name: "Coração de Ferro", nameEn: "Iron Heart", description: "Acumule 1000 minutos de cardio", descriptionEn: "Accumulate 1000 minutes of cardio", xpReward: 300, category: "cardio", iconEmoji: "❤️‍🔥" },

  // ── STREAK ──
  { key: "streak_7", name: "Semana de Fogo", nameEn: "Fire Week", description: "Mantenha um streak de 7 dias", descriptionEn: "Maintain a 7-day streak", xpReward: 100, category: "streak", iconEmoji: "🔥" },
  { key: "streak_30", name: "Mês Imbatível", nameEn: "Unbeatable Month", description: "Mantenha um streak de 30 dias", descriptionEn: "Maintain a 30-day streak", xpReward: 500, category: "streak", iconEmoji: "💎" },
  { key: "streak_100", name: "Centurião", nameEn: "Centurion", description: "Mantenha um streak de 100 dias", descriptionEn: "Maintain a 100-day streak", xpReward: 1000, category: "streak", iconEmoji: "⚡" },

  // ── SOCIAL ──
  { key: "first_friend", name: "Companheiro de Guilda", nameEn: "Guild Companion", description: "Adicione seu primeiro amigo", descriptionEn: "Add your first friend", xpReward: 50, category: "social", iconEmoji: "🤝" },
  { key: "first_party", name: "Líder de Party", nameEn: "Party Leader", description: "Crie sua primeira party de treino", descriptionEn: "Create your first workout party", xpReward: 75, category: "social", iconEmoji: "⚔️" },

  // ── RPG ──
  { key: "level_3", name: "Guerreiro Desperto", nameEn: "Awakened Warrior", description: "Alcance o nível 3", descriptionEn: "Reach level 3", xpReward: 200, category: "rpg", iconEmoji: "🗡️" },
  { key: "specialization_chosen", name: "Caminho Escolhido", nameEn: "Path Chosen", description: "Escolha sua primeira especialização", descriptionEn: "Choose your first specialization", xpReward: 100, category: "rpg", iconEmoji: "🌟" },
];

async function main() {
  console.log("🌱 Seeding database...\n");

  // ── Seed Exercises ──
  console.log("🏋️ Seeding exercises...");
  let exerciseCount = 0;
  for (const exercise of exercises) {
    await prisma.exercise.upsert({
      where: {
        // Use a combination approach since there's no unique constraint on name
        id: `seed-exercise-${exercise.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`,
      },
      update: {
        ...exercise,
      },
      create: {
        id: `seed-exercise-${exercise.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`,
        ...exercise,
      },
    });
    exerciseCount++;
  }
  console.log(`  ✅ ${exerciseCount} exercises seeded\n`);

  // ── Seed Achievements ──
  console.log("🏆 Seeding achievements...");
  let achievementCount = 0;
  for (const achievement of achievements) {
    await prisma.achievement.upsert({
      where: { key: achievement.key },
      update: {
        name: achievement.name,
        nameEn: achievement.nameEn,
        description: achievement.description,
        descriptionEn: achievement.descriptionEn,
        xpReward: achievement.xpReward,
        category: achievement.category,
        iconEmoji: achievement.iconEmoji,
      },
      create: achievement,
    });
    achievementCount++;
  }
  console.log(`  ✅ ${achievementCount} achievements seeded\n`);

  console.log("✨ Seeding complete!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("❌ Seed failed:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
