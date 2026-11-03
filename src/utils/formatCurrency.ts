/**
 * Utility to format prices consistently in Kenyan Shillings (KES / KSh)
 */
export function formatKES(amount: number): string {
  return `KSh ${Math.round(amount).toLocaleString('en-KE')}`;
}
