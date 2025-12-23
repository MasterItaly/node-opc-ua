import {
    AttributeIds,
    ClientSession,
    DataValue,
    ReadValueIdOptions
} from "node-opcua";
import { getNodeId } from '../../../_/functions/opc/get-node-id.function.js';
import { repeat } from '../../../_/functions/repeat.function.js';
import { LoggerUtil } from '../../../_/utils/logger.util.js';

/**
 * * Log Node-ID
 * @param session
 * @param namespaceIndex
 * @param nodeName
 * @returns 
 */
export function logNodeId(
    session: ClientSession,
    namespaceIndex: number,
    nodeName: string
): NodeJS.Timeout {
    const readItem: ReadValueIdOptions = {
        nodeId: getNodeId(namespaceIndex, nodeName),
        attributeId: AttributeIds.Value
    };

    const timeout: NodeJS.Timeout = repeat(async (): Promise<void> => {
        try {
            const data: DataValue = await session.read(readItem);
            const value: any = data.value.value;
            LoggerUtil.log(nodeName, data.serverTimestamp, value);
        } catch (error: unknown) {
            LoggerUtil.error(
                `OPC-UA Read Error (${nodeName})`,
                error
            );
        }
    }, 5);

    return timeout;
}
