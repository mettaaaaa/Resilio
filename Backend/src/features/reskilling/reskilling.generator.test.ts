import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { generateRoadmap } from "./reskilling.generator.js";

describe("generateRoadmap", () => {
  it("removes duplicate skills and creates milestones", () => {
    const roadmap = generateRoadmap("Data Analyst", ["SQL", "Python", "SQL"]);

    assert.equal(roadmap.targetCareer, "Data Analyst");
    assert.equal(roadmap.milestones.length, 2);
    assert.deepEqual(
      roadmap.milestones.map((milestone) => milestone.skill.toLowerCase()).sort(),
      ["python", "sql"]
    );
    assert.ok(roadmap.milestones.every((milestone) => milestone.completed === false));
  });
});