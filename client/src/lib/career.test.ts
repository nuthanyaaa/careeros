import { describe, expect, it } from "vitest";
import {
  applyCareerUpdate,
  getCareerMilestones,
  getRecommendedCourses,
  type CareerState,
} from "./career";

describe("connected career journey", () => {
  it("keeps the four stable milestone identifiers across tracks", () => {
    for (const goal of [
      "Full-Stack Developer",
      "UX / Product Designer",
      "Data Analyst",
      "Product Manager",
    ]) {
      const path = getCareerMilestones(goal);
      expect(path).toHaveLength(4);
      expect(path.map(m => m.id)).toEqual([
        "foundations",
        "react",
        "project",
        "launch",
      ]);
      expect(path.every(m => m.skills.length > 0)).toBe(true);
    }
  });
  it("adapts roadmap skills to the selected career direction", () => {
    expect(getCareerMilestones("Data Analyst")[1].skills).toContain("SQL");
    expect(getCareerMilestones("UX / Product Designer")[1].skills).toContain(
      "Figma"
    );
    expect(getCareerMilestones("Product Manager")[1].skills).toContain(
      "Metrics"
    );
    expect(getCareerMilestones("Full-Stack Developer")[1].skills).toContain(
      "React"
    );
  });
  it("puts a relevant learning resource first", () => {
    expect(getRecommendedCourses("UX / Product Designer")[0].id).toBe("design");
    expect(getRecommendedCourses("Data Analyst")[0].id).toBe("python");
    expect(getRecommendedCourses("Full-Stack Developer")[0].id).toBe("react");
  });
  it("does not transfer completed milestones to a different career", () => {
    const old = {
      goal: "Full-Stack Developer",
      completed: ["foundations", "react"],
      completedByGoal: {},
    } as CareerState;
    const next = applyCareerUpdate(old, { goal: "Data Analyst" });
    expect(next.completed).toEqual([]);
    expect(next.completedByGoal["Full-Stack Developer"]).toEqual([
      "foundations",
      "react",
    ]);
    const dataProgress = applyCareerUpdate(next, {
      completed: ["foundations"],
    });
    const restored = applyCareerUpdate(dataProgress, {
      goal: "Full-Stack Developer",
    });
    expect(restored.completed).toEqual(["foundations", "react"]);
    expect(restored.completedByGoal["Data Analyst"]).toEqual(["foundations"]);
  });
  it("does not reset progress for ordinary profile edits", () => {
    const old = {
      goal: "Data Analyst",
      completed: ["foundations"],
      completedByGoal: {},
    } as CareerState;
    expect(applyCareerUpdate(old, { name: "Sam" }).completed).toEqual([
      "foundations",
    ]);
  });
});
