import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import { after, before, describe, it } from "node:test";
import app from "../app.js";
import { prisma } from "../config/prisma.js";

type ApiBody = { status?: string; message?: string; data?: Record<string, any> };
const server = app.listen(0, "127.0.0.1");
let baseUrl = "";
let userEmails: string[] = [];
let jobId: string | undefined;

before(async () => {
  await once(server, "listening");
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  baseUrl = `http://127.0.0.1:${address.port}/api`;
});

after(async () => {
  const closed = once(server, "close");
  server.close();
  await closed;
  if (jobId) await prisma.job.deleteMany({ where: { id: jobId } });
  if (userEmails.length) {
    await prisma.user.deleteMany({ where: { email: { in: userEmails } } });
  }
  await prisma.$disconnect();
});

async function call<T extends ApiBody>(
  path: string,
  options: { method?: string; token?: string; body?: unknown } = {}
) {
  const headers: Record<string, string> = {};
  if (options.token) headers.Authorization = `Bearer ${options.token}`;
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  const response = await fetch(`${baseUrl}${path}`, {
    method: options.method ?? "GET",
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });
  return { status: response.status, body: await response.json() as T };
}

async function createAccount(name: string) {
  const email = `phase6-${randomUUID()}@example.test`;
  userEmails.push(email);
  const password = `Phase6-${randomUUID()}`;
  const created = await call<{ data: { token: string; user: { id: string } } }>("/auth/register", {
    method: "POST", body: { name, email, password },
  });
  assert.equal(created.status, 201);
  assert.ok(created.body.data?.token);
  userEmails.push(email);
  const loggedIn = await call<{ data: { token: string } }>("/auth/login", {
    method: "POST", body: { email, password },
  });
  assert.equal(loggedIn.status, 200);
  return { token: loggedIn.body.data.token, email };
}

describe("saved-data API flows (requires a migrated PostgreSQL database)", () => {
  it("creates, reads, updates, and isolates the user's feature data", async () => {
    const owner = await createAccount("Phase Six Test User");
    const other = await createAccount("Phase Six Other User");

    const profile = await call("/profile", {
      method: "PUT", token: owner.token,
      body: { currentRole: "Operations Analyst", skills: ["SQL", "Excel"], yearsExperience: 4, minSalary: 9000000 },
    });
    assert.equal(profile.status, 200);
    const readProfile = await call<{ data: { profile: { currentRole: string } } }>("/profile", { token: owner.token });
    assert.equal(readProfile.body.data?.profile.currentRole, "Operations Analyst");

    const assessment = await call<{ data: { assessment: { id: string; overallScore: number } } }>("/career-assessments", {
      method: "POST", token: owner.token,
      body: { skillRelevance: 4, industryOutlook: "stable", automationExposure: "low", learningHabit: "regular", professionalNetwork: 3 },
    });
    assert.equal(assessment.status, 201);
    assert.ok(assessment.body.data?.assessment.overallScore >= 0);
    const assessments = await call<{ data: { assessments: { id: string }[] } }>("/career-assessments", { token: owner.token });
    assert.ok(assessments.body.data?.assessments.some((item) => item.id === assessment.body.data?.assessment.id));

    const simulation = await call<{ data: { simulation: { id: string; breakdown: { runwayMonths: number } } } }>("/financial-simulations", {
      method: "POST", token: owner.token,
      body: { scenario: "job-loss", savings: 20000000, emergencyFund: 5000000, monthlyIncome: 10000000, severance: 0, essentialExpenses: 4000000, nonessentialExpenses: 500000, debtPayments: 500000 },
    });
    assert.equal(simulation.status, 201);
    assert.ok(simulation.body.data?.simulation.breakdown.runwayMonths > 0);
    const simulations = await call<{ data: { simulations: { id: string }[] } }>("/financial-simulations", { token: owner.token });
    assert.ok(simulations.body.data?.simulations.some((item) => item.id === simulation.body.data?.simulation.id));

    const recommendations = await call<{ data: { recommendations: { targetRole: string }[] } }>("/career-transitions/recommendations", { token: owner.token });
    assert.equal(recommendations.status, 200);
    assert.ok((recommendations.body.data?.recommendations.length ?? 0) > 0);
    const transition = await call<{ data: { transition: { id: string } } }>("/career-transitions", {
      method: "POST", token: owner.token,
      body: { targetRole: "Business Analyst", skillCompatibility: 80, salaryRange: "Rp 9m–14m", skillGaps: "BPMN", estimatedTrainingCost: 1000000, estimatedDuration: "2 months", industryDemand: "High" },
    });
    assert.equal(transition.status, 201);
    const transitions = await call<{ data: { transitions: { id: string }[] } }>("/career-transitions", { token: owner.token });
    assert.ok(transitions.body.data?.transitions.some((item) => item.id === transition.body.data?.transition.id));

    const job = await call<{ data: { job: { id: string } } }>("/jobs", {
      method: "POST", token: owner.token,
      body: { title: "Business Analyst", company: "Test Co", location: "Jakarta", arrangement: "Hybrid", type: "Full-time", level: "Mid-level", minSalary: 9000000, maxSalary: 14000000, salaryType: "Monthly", description: "Integration test listing", skills: ["SQL", "Excel"] },
    });
    assert.equal(job.status, 201);
    jobId = job.body.data?.job.id;
    assert.ok(jobId);
    const interaction = await call<{ data: { interaction: { saved: boolean; applied: boolean } } }>(`/jobs/${jobId}/interaction`, {
      method: "PUT", token: owner.token, body: { saved: true, applied: true },
    });
    assert.equal(interaction.body.data?.interaction.saved, true);
    const jobs = await call<{ data: { jobs: { id: string; interactions: { saved: boolean }[] }[] } }>("/jobs", { token: owner.token });
    assert.equal(jobs.body.data?.jobs.find((item) => item.id === jobId)?.interactions[0]?.saved, true);

    const draft = await call<{ data: { roadmap: { targetCareer: string; estimatedDuration: string; estimatedCost: number; milestones: { skill: string; objective: string; resource: string; duration: string; cost: string; priority: string; completed: boolean }[] } } }>("/reskilling-roadmaps/generate", {
      method: "POST", token: owner.token, body: { targetCareer: "Business Analyst", skillGaps: ["SQL"] },
    });
    assert.equal(draft.status, 200);
    const roadmap = await call<{ data: { roadmap: { id: string; milestones: { id: string; completed: boolean }[] } } }>("/reskilling-roadmaps", {
      method: "POST", token: owner.token, body: draft.body.data?.roadmap,
    });
    assert.equal(roadmap.status, 201);
    const milestone = roadmap.body.data?.roadmap.milestones[0];
    assert.ok(milestone);
    const milestoneUpdate = await call(`/reskilling-roadmaps/milestones/${milestone.id}`, { method: "PATCH", token: owner.token, body: { completed: true } });
    assert.equal(milestoneUpdate.status, 200);
    const roadmaps = await call<{ data: { roadmaps: { id: string; milestones: { completed: boolean }[] }[] } }>("/reskilling-roadmaps", { token: owner.token });
    assert.equal(roadmaps.body.data?.roadmaps.find((item) => item.id === roadmap.body.data?.roadmap.id)?.milestones[0]?.completed, true);

    const plan = await call<{ data: { plan: { id: string; budgets: { id: string; actual: number }[]; goals: { id: string; value: number }[] } } }>("/post-layoff", {
      method: "POST", token: owner.token,
      body: { budgets: [{ category: "Housing", planned: 3000000, actual: 2800000 }], goals: [{ title: "Applications", target: 5, unit: "/ week", value: 1 }], applications: [] },
    });
    assert.equal(plan.status, 201);
    const budget = plan.body.data?.plan.budgets[0];
    const goal = plan.body.data?.plan.goals[0];
    assert.ok(budget && goal);
    const budgetUpdate = await call(`/post-layoff/budgets/${budget.id}`, { method: "PATCH", token: owner.token, body: { actual: 2900000 } });
    assert.equal(budgetUpdate.status, 200);
    const goalUpdate = await call(`/post-layoff/goals/${goal.id}`, { method: "PATCH", token: owner.token, body: { value: 2, target: 6 } });
    assert.equal(goalUpdate.status, 200);
    const application = await call<{ data: { application: { id: string; status: string } } }>("/post-layoff/applications", {
      method: "POST", token: owner.token, body: { role: "Analyst", company: "Test Co", salary: "Rp 9m", status: "Applied" },
    });
    assert.equal(application.status, 201);
    const appId = application.body.data?.application.id;
    assert.ok(appId);
    assert.equal((await call(`/post-layoff/applications/${appId}`, { method: "PATCH", token: owner.token, body: { status: "Interview" } })).status, 200);
    const savedPlan = await call<{ data: { plan: { budgets: { actual: number }[]; goals: { value: number; target: number }[]; applications: { status: string }[] } } }>("/post-layoff", { token: owner.token });
    assert.equal(savedPlan.body.data?.plan.budgets[0]?.actual, 2900000);
    assert.equal(savedPlan.body.data?.plan.goals[0]?.value, 2);
    assert.equal(savedPlan.body.data?.plan.applications[0]?.status, "Interview");
    assert.equal((await call(`/post-layoff/applications/${appId}`, { method: "DELETE", token: owner.token })).status, 200);

    const otherProfile = await call<{ data: { profile: null } }>("/profile", { token: other.token });
    assert.equal(otherProfile.body.data?.profile, null);
    const deniedBudget = await call(`/post-layoff/budgets/${budget.id}`, { method: "PATCH", token: other.token, body: { actual: 1 } });
    assert.equal(deniedBudget.status, 404);
  });
});
