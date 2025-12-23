import { AddressSpace, Namespace, OPCUAServer, UAObject } from "node-opcua";
import { getBaseUrl } from '../_/functions/opc/get-base-url.function.js';
import { setOpcLogger } from '../_/functions/opc/set-opc-logger.function.js';
import { LoggerUtil } from '../_/utils/logger.util.js';
import { config } from '../config.js';
import { addVariableDouble } from './_/functions/add-variable-double.function.js';
import { createDevice } from './_/functions/create-device.function.js';
import { createObjectFolder } from './_/functions/create-object-folder.function.js';
import { createServer } from './_/functions/create-server.function.js';
import { setServerEvents } from './_/functions/set-server-events.function.js';

async function main(): Promise<void> {
    LoggerUtil.log('Try starting...');
    setOpcLogger();

    //>> Server
    const server: OPCUAServer = createServer(config.serverName, config.port);
    await server.initialize();
    setServerEvents(server);

    //>> Address Space
    const addressSpace: AddressSpace | null = server.engine.addressSpace;
    if (addressSpace === null) {
        LoggerUtil.warn('"AddressSpace" is Empty!');
        return;
    }

    //>> Namespace
    const namespace: Namespace = addressSpace.getOwnNamespace();

    createStructure(addressSpace, namespace);

    for (const ns of addressSpace.getNamespaceArray()) {
        LoggerUtil.debug(`Namespace [${ns.index}]: ${ns.namespaceUri}`);
    }

    await server.start();
    LoggerUtil.success(`Server run under: ${getBaseUrl('127.0.0.1', config.port)}`);
}

function createStructure(addressSpace: AddressSpace, namespace: Namespace): void {
    const folder: UAObject = createObjectFolder(namespace, addressSpace, 'MyFolder');
    const device: UAObject = createDevice(namespace, folder, 'MyDevice');
    addVariableDouble(namespace, device, 'Temperature', 0, 100);
}

main();
