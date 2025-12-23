
/**
 * * Get Random Decimal
 * @param min 
 * @param max 
 * @param decimals 
 * @returns 
 */
export function getRandomDecimal(min: number, max: number, decimals: 1 | 2 | 3 = 2): number {
  return Number((Math.random() * (max - min) + min).toFixed(decimals));
}
