import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { scoreJob, toMonthlySalary } from "./job-matching.matcher.js";

describe("job matching", () => {
  it("converts annual salary to a monthly amount", () => {
    assert.equal(toMonthlySalary(120_000_000, "annual"), 10_000_000);
  });

  it("scores skill, salary, and experience fit", () => {
    const result = scoreJob(
      {
        maxSalary: 6_000_000,
        salaryType: "monthly",
        level: "Senior",
        skills: [{ name: "SQL" }, { name: "Excel" }],
      },
      {
        skills: ["sql", "Excel"],
        yearsExperience: 5,
        minSalary: 5_000_000,
      }
    );

    assert.equal(result.matchScore, 100);
    assert.deepEqual(result.matchedSkills, ["SQL", "Excel"]);
    assert.deepEqual(result.missingSkills, []);
    assert.equal(result.meetsMinSalary, true);
  });
});