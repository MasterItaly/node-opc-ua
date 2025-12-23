import { AddressSpace, Namespace, UAObject } from 'node-opcua';

/**
 * * Create Device
 * @param namespace 
 * @param addressSpace 
 * @returns 
 */
export function createObjectFolder(namespace: Namespace, addressSpace: AddressSpace, objectName: string): UAObject {
    return namespace.addObject({
        organizedBy: addressSpace.rootFolder.objects,
        browseName: objectName
    });
}
