import { describe, expect, it } from "vitest";
import { generateReview, REVIEW_BODY_TEMPLATES } from "./review-generator";

describe("generateReview", () => {
  it("always returns a body drawn from that score's own template pool", () => {
    for (let i = 0; i < 100; i += 1) {
      const { score, body } = generateReview();
      expect(REVIEW_BODY_TEMPLATES[score]).toContain(body);

      for (const otherScore of [1, 2, 3, 4, 5]) {
        if (otherScore !== score) {
          expect(REVIEW_BODY_TEMPLATES[otherScore]).not.toContain(body);
        }
      }
    }
  });

  it("returns a score between 1 and 5", () => {
    for (let i = 0; i < 100; i += 1) {
      const { score } = generateReview();
      expect(score).toBeGreaterThanOrEqual(1);
      expect(score).toBeLessThanOrEqual(5);
    }
  });
});
