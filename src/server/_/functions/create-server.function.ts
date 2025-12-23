import { OPCUAServer } from 'node-opcua';

/**
 * * Create Server
 * @param serverName 
 * @param port 
 * @returns 
 */
export function createServer(serverName: string, port: number): OPCUAServer {
    return new OPCUAServer({
        port: port,
        resourcePath: `/UA/${serverName}`,
        buildInfo: { productName: serverName, buildNumber: "1", buildDate: new Date() },
        serverCapabilities: {
            maxSessions: 10
        },
        serverInfo: {
            applicationName: 'My Custom OPC-Server'
        }
    });
}
