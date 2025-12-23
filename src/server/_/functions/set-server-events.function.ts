import { DataValue, OPCUAServer, OPCUAServerEndPoint, Request, Response, ServerSecureChannelLayer, ServerSession } from 'node-opcua';
import { IChannelData } from 'node-opcua-server/dist/i_channel_data.js';
import { ISocketData } from 'node-opcua-server/dist/i_socket_data.js';
import { LoggerUtil } from '../../../_/utils/logger.util.js';

/**
 * * Set Server Events
 * @param server 
 */
export function setServerEvents(server: OPCUAServer): void {
    server.on('create_session', (session: ServerSession): void => {
        LoggerUtil.log(`create_session`, { session });
    });

    server.on('session_activated', (session: ServerSession): void => {
        LoggerUtil.log(`session_activated`, { session });
    });

    server.on('session_closed', (session: ServerSession, reason: string): void => {
        LoggerUtil.log(`Session closed:`, {
            status: session.status,
            sessionName: session.sessionName,
            endpoint: session.endpoint?.endpointUrl,
            authenticationToken: session.authenticationToken.value.toString(),
            channel: session.channel
        });
    });

    server.on('post_initialize', (): void => {
        LoggerUtil.log(`post_initialize`);
    });

    server.on('serverRegistrationPending', (): void => {
        LoggerUtil.log(`serverRegistrationPending`);
    });

    server.on('serverRegistered', (): void => {
        LoggerUtil.log(`serverRegistered`);
    });

    server.on('serverRegistrationRenewed', (): void => {
        LoggerUtil.log(`serverRegistrationRenewed`);
    });

    server.on('serverUnregistered', (): void => {
        LoggerUtil.log(`serverUnregistered`);
    });

    server.on('event', (eventData: any): void => {
        LoggerUtil.log(`event`, { eventData });
    });

    server.on('request', (request: Request, channel: ServerSecureChannelLayer): void => {
        LoggerUtil.log(`Request:`, {
            handle: request.requestHeader.requestHandle,
            timestamp: request.requestHeader.timestamp,
            authenticationToken: request.requestHeader.authenticationToken.toString(),
            nodesToBrowse: (request as any).nodesToBrowse,
            isArray: Array.isArray((request as any).nodesToBrowse),
        });
    });

    server.on('response', (response: Response, channel: ServerSecureChannelLayer): void => {
        const results: Array<any> = ((response as any).results as Array<any>)?.map((item: any) => {
            return item instanceof DataValue ? item.value.value : item;
        }) ?? null;

        LoggerUtil.log(`Response:`, {
            handle: response.responseHeader.requestHandle,
            timestamp: response.responseHeader.timestamp,
            status: response.responseHeader.serviceResult?.toString(),
            results: results,
        });
    });

    server.on('newChannel', (channel: ServerSecureChannelLayer, endpoint: OPCUAServerEndPoint): void => {
        LoggerUtil.log('New Channel', {
            channelId: channel.channelId,
            securityMode: channel.securityMode,
            securityPolicy: channel.securityPolicy,
            sessionTokens: channel.sessionTokens,
            sessionTokensKeys: Object.keys(channel.sessionTokens),
            endpointPort: endpoint.port,
            endpointDescriptionCount: endpoint.endpointDescriptions?.length
        });
    });

    server.on('closeChannel', (channel: ServerSecureChannelLayer, endpoint: OPCUAServerEndPoint): void => {
        LoggerUtil.log('Close Channel', {
            channelId: channel.channelId,
            securityMode: channel.securityMode,
            securityPolicy: channel.securityPolicy,
            sessionTokens: channel.sessionTokens,
            sessionTokensKeys: Object.keys(channel.sessionTokens),
            endpointPort: endpoint.port,
            endpointDescriptionCount: endpoint.endpointDescriptions?.length
        });
    });

    server.on('connectionRefused', (socketData: ISocketData, endpoint: OPCUAServerEndPoint): void => {
        LoggerUtil.log(`connectionRefused`, { socketData, endpoint });
    });

    server.on('openSecureChannelFailure', (socketData: ISocketData, channelData: IChannelData, endpoint: OPCUAServerEndPoint): void => {
        LoggerUtil.log(`openSecureChannelFailure`, { socketData, channelData, endpoint });
    });
}
