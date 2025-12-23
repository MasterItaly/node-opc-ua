import { DataType, Namespace, UAObject, UAVariable, Variant } from 'node-opcua';
import { getRandomInt } from '../../../_/functions/get-random-int.function.js';
import { getNodeId } from '../../../_/functions/opc/get-node-id.function.js';
import { config } from '../../../config.js';

/**
 * * Add Variable - Boolean
 * @param namespace 
 * @param device 
 * @param variableName 
 * @param min 
 * @param max 
 * @param description 
 * @returns 
 */
export function addVariableBoolean(namespace: Namespace, device: UAObject, variableName: string, min: number, max: number, description?: string): UAVariable {
    return namespace.addVariable({
        componentOf: device,
        browseName: variableName,
        nodeId: getNodeId(config.namespaceIndex, variableName),
        dataType: "Boolean",
        description: description,
        value: {
            get: (): Variant =>
                new Variant({
                    dataType: DataType.Double,
                    value: getRandomInt(min, max),
                })
        },
        minimumSamplingInterval: 1000,
    });
}
