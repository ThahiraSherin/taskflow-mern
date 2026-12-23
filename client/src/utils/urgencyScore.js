const priorityWeight = { High: 3, Medium: 2, Low: 1 };

export const getUrgencyScore = (task) => {
  if (!task.dueDate) return 0;
  const now = new Date();
  const due = new Date(task.dueDate);
  const diffDays = Math.max(1, (due - now) / (1000 * 60 * 60 * 24));
  const weight = priorityWeight[task.priority] || 1;
  return weight / diffDays;
};