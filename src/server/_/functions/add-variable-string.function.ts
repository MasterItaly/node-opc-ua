import { DataType, Namespace, UAObject, UAVariable, Variant } from 'node-opcua';
import { getNodeId } from '../../../_/functions/opc/get-node-id.function.js';
import { config } from '../../../config.js';

/**
 * * Add Variable - String
 * @param namespace 
 * @param device 
 * @param variableName 
 * @param value 
 * @param description 
 * @returns 
 */
export function addVariableString(namespace: Namespace, device: UAObject, variableName: string, value: string, description?: string): UAVariable {
    return namespace.addVariable({
        componentOf: device,
        browseName: variableName,
        nodeId: getNodeId(config.namespaceIndex, variableName),
        dataType: "String",
        description: description,
        value: {
            get: (): Variant =>
                new Variant({
                    dataType: DataType.Double,
                    value: value,
                })
        },
        minimumSamplingInterval: 1000,
    });
}
