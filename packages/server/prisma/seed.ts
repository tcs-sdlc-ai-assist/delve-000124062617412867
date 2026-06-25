import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log("Seeding database...");

  // Create demo user
  const passwordHash = await bcrypt.hash("demo123", 10);

  const demoUser = await prisma.user.upsert({
    where: { username: "demo" },
    update: {},
    create: {
      username: "demo",
      displayName: "Demo Player",
      passwordHash,
    },
  });

  console.log(`Created demo user: ${demoUser.id}`);

  // Create initial user_stats for demo user
  await prisma.userStats.upsert({
    where: { userId: demoUser.id },
    update: {},
    create: {
      userId: demoUser.id,
      runs: 0,
      wins: 0,
      bestScore: 0,
      bestFloor: 0,
      streak: 0,
      longestStreak: 0,
    },
  });

  console.log("Created demo user stats");

  // Create content record with version 1.0.0
  const contentData = {
    cards: [
      {
        id: "strike",
        name: "Strike",
        type: "attack",
        cost: 1,
        description: "Deal 6 damage.",
        damage: 6,
        upgraded: false,
      },
      {
        id: "defend",
        name: "Defend",
        type: "skill",
        cost: 1,
        description: "Gain 5 block.",
        block: 5,
        upgraded: false,
      },
      {
        id: "bash",
        name: "Bash",
        type: "attack",
        cost: 2,
        description: "Deal 8 damage. Apply 2 Vulnerable.",
        damage: 8,
        effects: [{ id: "vulnerable", name: "Vulnerable", stacks: 2, duration: 2 }],
        upgraded: false,
      },
      {
        id: "cleave",
        name: "Cleave",
        type: "attack",
        cost: 1,
        description: "Deal 8 damage to ALL enemies.",
        damage: 8,
        upgraded: false,
      },
      {
        id: "iron_wave",
        name: "Iron Wave",
        type: "attack",
        cost: 1,
        description: "Gain 5 block. Deal 5 damage.",
        damage: 5,
        block: 5,
        upgraded: false,
      },
    ],
    relics: [
      {
        id: "burning_blood",
        name: "Burning Blood",
        description: "At the end of combat, heal 6 HP.",
        rarity: "common",
      },
      {
        id: "ring_of_snake",
        name: "Ring of the Snake",
        description: "At the start of each combat, draw 2 additional cards.",
        rarity: "common",
      },
    ],
    enemies: [
      {
        id: "jaw_worm",
        name: "Jaw Worm",
        hp: 44,
        intents: [
          { type: "attack", value: 11 },
          { type: "defend", value: 6 },
          { type: "buff", value: 3 },
        ],
      },
      {
        id: "cultist",
        name: "Cultist",
        hp: 50,
        intents: [
          { type: "buff", value: 3 },
          { type: "attack", value: 6 },
        ],
      },
      {
        id: "louse_red",
        name: "Red Louse",
        hp: 15,
        intents: [
          { type: "attack", value: 6 },
          { type: "buff", value: 3 },
        ],
      },
    ],
    bosses: [
      {
        id: "slime_boss",
        name: "Slime Boss",
        hp: 150,
        intents: [
          { type: "attack", value: 35 },
          { type: "debuff", value: 2 },
          { type: "attack", value: 16 },
        ],
      },
    ],
    starterDeck: [
      "strike",
      "strike",
      "strike",
      "strike",
      "strike",
      "defend",
      "defend",
      "defend",
      "defend",
      "bash",
    ],
    contentVersion: "1.0.0",
  };

  await prisma.content.upsert({
    where: { version: "1.0.0" },
    update: { data: contentData },
    create: {
      version: "1.0.0",
      data: contentData,
    },
  });

  console.log("Created content v1.0.0");

  // Create today's daily seed
  const today = new Date().toISOString().slice(0, 10);
  const dailySeed = `daily-${today}-${Math.random().toString(36).substring(2, 10)}`;

  await prisma.dailySeed.upsert({
    where: { date: today },
    update: {},
    create: {
      date: today,
      seed: dailySeed,
      contentVersion: "1.0.0",
    },
  });

  console.log(`Created daily seed for ${today}`);

  console.log("Seeding complete.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error("Seed error:", error);
    await prisma.$disconnect();
    process.exit(1);
  });
