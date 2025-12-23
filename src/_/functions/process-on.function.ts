import { LoggerUtil } from '../utils/logger.util.js';

/**
 * * Process On
 * * Add Process On Events to Application.
 */
export function processOn(): void {
    process.on('disconnect', (...args): void => {
        LoggerUtil.info('[ProcessOn] Disconnect:', { args });
    });

    process.on('rejectionHandled', (...args): void => {
        LoggerUtil.warn('[ProcessOn]  Rejection Handled:', { args });
    });

    process.on('warning', (...args): void => {
        LoggerUtil.warn('[ProcessOn] Warning:', { args });
    });

    process.on('message', (...args): void => {
        LoggerUtil.info('[ProcessOn] Message:', { args });
    });

    process.on('multipleResolves', (...args): void => {
        LoggerUtil.warn('[ProcessOn] Multiple Resolves:', { args });
    });

    process.on('worker', (...args): void => {
        LoggerUtil.info('[ProcessOn] Worker:', { args });
    });

    process.on('unhandledRejection', (reason, promise): void => {
        LoggerUtil.warn('[ProcessOn] Unhandled Rejection:', { reason });
    });

    process.on('uncaughtException', (err): void => {
        LoggerUtil.warn('[ProcessOn] Uncaught Exception:', { err });
        process.exit(1);
    });

    process.on('beforeExit', (...args): void => {
        LoggerUtil.info('[ProcessOn] Before Exit:', { args });
    });

    process.on('exit', (...args): void => {
        LoggerUtil.info('[ProcessOn] Exit:', { args });
    });
}
