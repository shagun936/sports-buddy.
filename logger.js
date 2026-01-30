export function logAction(action, data) {
  console.log(`[${new Date().toISOString()}] ${action}`, data);
}
