import { DayJsUtil } from './dayjs.util.js';

export class LoggerUtil {
    public static log(message: string, ...args: Array<any>): void {
        console.log(`⚪ ${DayJsUtil.nowAsString()} ${message}`, ...args);
    }

    public static success(message: string, ...args: Array<any>): void {
        console.log(`🟢 ${DayJsUtil.nowAsString()} ${message}`, ...args);
    }

    public static info(message: string, ...args: Array<any>): void {
        console.log(`🔵 ${DayJsUtil.nowAsString()} ${message}`, ...args);
    }

    public static debug(message: string, ...args: Array<any>): void {
        console.debug(`🟣 ${DayJsUtil.nowAsString()} ${message}`, ...args);
    }

    public static verbose(message: string, ...args: Array<any>): void {
        console.debug(`💜 ${DayJsUtil.nowAsString()} ${message}`, ...args);
    }

    public static warn(message: string, ...args: Array<any>): void {
        console.warn(`🟠 ${DayJsUtil.nowAsString()} ${message}`, ...args);
    }

    public static error(message: string, ...args: Array<any>): void {
        console.error(`🔴 ${DayJsUtil.nowAsString()} ${message}`, ...args);
    }

    public static throw(message: string, ...args: Array<any>): void {
        LoggerUtil.error(message, ...args);
        process.exit(1);
    }

    public static empty(): void {
        console.log('');
    }

    public static table(tabularData?: any, properties?: Array<string>): void {
        console.table(tabularData, properties);
    }
}
