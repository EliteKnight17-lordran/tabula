import { describe, expect, it } from "vitest";
import { isOverdue } from "@/lib/assignment-status";

describe("isOverdue", () => {
  const now = new Date("2026-12-14T12:00:00.000Z");

  it("returns true when an incomplete assignment is past due", () => {
    expect(
      isOverdue(new Date("2026-12-13T12:00:00.000Z"), "TODO", now),
    ).toBe(true);
  });

  it("returns false when an assignment is due in the future", () => {
    expect(
      isOverdue(new Date("2026-12-15T12:00:00.000Z"), "IN_PROGRESS", now),
    ).toBe(false);
  });

  it("does not mark completed assignments overdue", () => {
    expect(
      isOverdue(new Date("2026-12-13T12:00:00.000Z"), "COMPLETED", now),
    ).toBe(false);
  });

  it("does not mark assignments without a due date overdue", () => {
    expect(isOverdue(null, "TODO", now)).toBe(false);
  });
});
