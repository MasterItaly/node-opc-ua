import { setDebugLogger, setErrorLogger, setWarningLogger } from 'node-opcua';
import { LoggerUtil } from '../../utils/logger.util.js';

/**
 * * Set OPC-Logger
 */
export function setOpcLogger(): void {
    const customDebugLogger: (data?: any, ...argN: Array<any>) => void = (data?: any, ...argN: Array<any>): void => {
        LoggerUtil.debug('[OPC] Debug:', { data, argN });
    };

    const customErrorLogger: (data?: any, ...argN: Array<any>) => void = (data?: any, ...argN: Array<any>): void => {
        LoggerUtil.error('[OPC] Error:', { data, argN });
    };

    const customWarningLogger: (data?: any, ...argN: Array<any>) => void = (data?: any, ...argN: Array<any>): void => {
        LoggerUtil.warn('[OPC] Warning:', { data, argN });
    };

    setDebugLogger(customDebugLogger);
    setErrorLogger(customErrorLogger);
    setWarningLogger(customWarningLogger);
}
