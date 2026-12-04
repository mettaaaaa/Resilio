import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { recommendCareers } from "./career-transition.recommender.js";

describe("recommendCareers", () => {
  it("returns no more than the requested number of recommendations", () => {
    const recommendations = recommendCareers(["SQL"], 3);

    assert.equal(recommendations.length, 3);
  });

  it("sorts recommendations from highest to lowest skill compatibility", () => {
    const recommendations = recommendCareers(["SQL", "Excel", "Data Analysis"]);

    for (let index = 1; index < recommendations.length; index++) {
      assert.ok(
        recommendations[index - 1].skillCompatibility >=
          recommendations[index].skillCompatibility
      );
    }
  });
});