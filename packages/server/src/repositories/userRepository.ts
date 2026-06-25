import prisma from "../config/database";
/** Local interface mirroring the Prisma User model (avoids dependency on prisma generate). */
interface User {
  id: string;
  username: string;
  displayName: string;
  passwordHash: string;
  createdAt: Date;
}

export async function createUser(data: {
  username: string;
  displayName: string;
  passwordHash: string;
}): Promise<User> {
  try {
    const user = await prisma.user.create({
      data: {
        username: data.username,
        displayName: data.displayName,
        passwordHash: data.passwordHash,
      },
    });
    return user;
  } catch (err: unknown) {
    if (
      err instanceof Error &&
      "code" in err &&
      (err as { code: string }).code === "P2002"
    ) {
      throw new Error(`Username "${data.username}" is already taken`);
    }
    throw err;
  }
}

export async function findByUsername(
  username: string
): Promise<User | null> {
  const user = await prisma.user.findUnique({
    where: { username },
  });
  return user;
}

export async function findById(userId: string): Promise<User | null> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });
  return user;
}
