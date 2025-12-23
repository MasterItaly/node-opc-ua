import { OPCUAClient } from 'node-opcua';

/**
 * * Create Client
 * @returns 
 */
export function createClient(): OPCUAClient {
    return OPCUAClient.create({ endpointMustExist: false });
}
