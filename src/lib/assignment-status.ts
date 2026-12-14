export type AssignmentStatus = "TODO" | "IN_PROGRESS" | "COMPLETED";

export function isOverdue(
  dueDate: Date | null,
  status: AssignmentStatus,
  now: Date = new Date(),
): boolean {
  if (!dueDate || status === "COMPLETED") {
    return false;
  }

  return dueDate.getTime() < now.getTime();
}
