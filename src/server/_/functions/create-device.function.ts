import { Namespace, UAObject } from "node-opcua";

/**
 * * Create Device
 * @param namespace 
 * @param parentFolder 
 * @param name 
 * @returns 
 */
export function createDevice(namespace: Namespace, parentFolder: UAObject, name: string): UAObject {
    return namespace.addObject({
        organizedBy: parentFolder,
        browseName: name
    });
}
