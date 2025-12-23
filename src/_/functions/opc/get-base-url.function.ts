/**
 * * Get Base Url
 * @param ip 
 * @param port 
 * @returns 
 */
export function getBaseUrl(ip: string, port: number): string {
    return `opc.tcp://${ip}:${port}`;
}
