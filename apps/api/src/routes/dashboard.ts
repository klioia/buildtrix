import { prisma } from "@buildtrix/database";
import { PLAN_MONTHLY_CREDITS, TOOL_CATALOG, type Plan } from "@buildtrix/shared";
import { Router } from "express";

export const dashboardRouter = Router();

dashboardRouter.get("/dashboard/:userId", async (req, res) => {
  const { userId } = req.params;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      plan: true,
      credits: true,
      workspaces: {
        select: {
          id: true,
          name: true,
          generations: {
            orderBy: { createdAt: "desc" },
            take: 5,
            select: {
              id: true,
              tool: true,
              status: true,
              createdAt: true
            }
          }
        }
      }
    }
  });

  if (!user) {
    return res.status(404).json({ ok: false, error: "Usuário não encontrado." });
  }

  const monthlyLimit = PLAN_MONTHLY_CREDITS[user.plan as Plan];
  const used = monthlyLimit === 999999 ? 0 : Math.max(monthlyLimit - user.credits, 0);
  const usagePercent = monthlyLimit === 999999 ? 0 : Math.round((used / monthlyLimit) * 100);

  return res.json({
    ok: true,
    profile: {
      id: user.id,
      name: user.name,
      email: user.email,
      plan: user.plan,
      credits: user.credits
    },
    usage: {
      used,
      total: monthlyLimit,
      percentage: usagePercent
    },
    tools: TOOL_CATALOG,
    recentGenerations: user.workspaces.flatMap((workspace) =>
      workspace.generations.map((generation) => ({
        ...generation,
        workspaceId: workspace.id,
        workspaceName: workspace.name
      }))
    )
  });
});
