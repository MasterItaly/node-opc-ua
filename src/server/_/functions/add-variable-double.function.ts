import { DataType, Namespace, UAObject, UAVariable, Variant } from 'node-opcua';
import { getRandomDecimal } from '../../../_/functions/get-random-decimal.function.js';
import { getNodeId } from '../../../_/functions/opc/get-node-id.function.js';
import { config } from '../../../config.js';

/**
 * * Add Variable - Double
 * @param namespace 
 * @param device 
 * @param variableName 
 * @param value 
 * @returns 
 */
export function addVariableDouble(namespace: Namespace, device: UAObject, variableName: string, min: number, max: number, description?: string): UAVariable {
    return namespace.addVariable({
        componentOf: device,
        browseName: variableName,
        nodeId: getNodeId(config.namespaceIndex, variableName),
        dataType: "Double",
        description: description,
        value: {
            get: (): Variant =>
                new Variant({
                    dataType: DataType.Double,
                    value: getRandomDecimal(min, max),
                })
        },
        minimumSamplingInterval: 1000,
    });
}
