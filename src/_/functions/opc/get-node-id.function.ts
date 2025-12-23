/**
 * * Get Node ID
 * @param namespace 
 * @param variableName 
 * @returns 
 */
export function getNodeId(namespace: string | number, variableName: string): string {
    return `ns=${namespace};s=${variableName}`;
}
