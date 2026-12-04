import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { calculateCareerResilience } from "./career-assessment.calculator.js";

describe("calculateCareerResilience", () => {
  it("returns a score from the submitted assessment factors", () => {
    const result = calculateCareerResilience({
      skillRelevance: 5,
      industryOutlook: "growing",
      automationExposure: "low",
      learningHabit: "regular",
      professionalNetwork: 5,
    });

    assert.equal(result.overallScore, 100);
    assert.equal(result.level, "high");
    assert.deepEqual(result.vulnerabilities, []);
  });

  it("identifies weak assessment factors as vulnerabilities", () => {
    const result = calculateCareerResilience({
      skillRelevance: 1,
      industryOutlook: "declining",
      automationExposure: "high",
      learningHabit: "rare",
      professionalNetwork: 1,
    });

    assert.equal(result.level, "low");
    assert.ok(result.vulnerabilities.length > 0);
  });
});