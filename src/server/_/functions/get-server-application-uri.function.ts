/**
 * * Get Server Application-URI
 * @param hostname 
 * @param organisation 
 * @param applicationName 
 * @returns 
 */
export function getServerApplicationUri(hostname: string, organisation: string, applicationName: string): string {
    return `urn:${hostname}:${organisation}:${applicationName}`;
}
