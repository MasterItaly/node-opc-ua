import { AttributeIds, BrowseDirection, ClientSession, DataValue, NodeClass, OPCUAClient, ReferenceDescription } from "node-opcua";
import { getBaseUrl } from '../_/functions/opc/get-base-url.function.js';
import { LoggerUtil } from '../_/utils/logger.util.js';
import { config } from '../config.js';
import { createClient } from './_/functions/create-client.function.js';
import { logNodeId } from './_/functions/log-node-id.function.js';

async function main(): Promise<void> {
    LoggerUtil.log('Try starting...');

    const client: OPCUAClient = createClient();
    await client.connect(getBaseUrl('127.0.0.1', config.port));

    const session: ClientSession = await client.createSession();

    await log(session);

    LoggerUtil.empty();

    logNodeId(session, config.namespaceIndex, 'Temperature');
}

async function log(session: ClientSession): Promise<void> {
    //>> 
    const namespaceArrayNodeId = "i=2255";
    const nsData: DataValue = await session.read({ nodeId: namespaceArrayNodeId, attributeId: AttributeIds.Value });
    const namespaces: string[] = nsData.value.value;
    LoggerUtil.log("Namespaces:", namespaces);

    //>> 
    const customNamespaceIndex: number = namespaces.findIndex(ns => ns.startsWith("urn:"));
    if (customNamespaceIndex === -1) {
        LoggerUtil.log("No custom Namespace-URN founded.");
        return;
    }
    LoggerUtil.log("Custom Namespace-URN:", namespaces[customNamespaceIndex]);

    //>> 
    const browseResult = await session.browse({
        nodeId: "i=85", // RootFolder/Objects
        browseDirection: BrowseDirection.Forward,
        nodeClassMask: NodeClass.Object,
        referenceTypeId: "Organizes", // nur organisierte Objekte
        includeSubtypes: true
    });

    LoggerUtil.log("All ObjectFolders in the RootFolder:");
    browseResult.references?.forEach((ref: ReferenceDescription): void => {
        if (ref.nodeId.namespace === customNamespaceIndex) {
            LoggerUtil.log(`- ${ref.browseName.name} (NodeId: ${ref.nodeId.toString()})`);
        }
    });

}

main();
