import { db } from "@/lib/db";

const FREE_TRIAL_LIMIT = 5;

export async function assertReadingAccess(userId: string) {
  const user = await db.user.findUnique({ where: { id: userId } });
  if (!user) throw new Error("User not found");

  const isPaid = user.subscriptionStatus === "active";
  const remaining = Math.max(0, FREE_TRIAL_LIMIT - user.trialUsed);

  if (!isPaid && remaining <= 0) {
    throw new Error("TRIAL_LIMIT_REACHED");
  }

  return { user, isPaid, remaining };
}

export async function incrementTrialUsage(userId: string) {
  await db.user.update({
    where: { id: userId },
    data: { trialUsed: { increment: 1 } },
  });
}
