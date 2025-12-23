

/**
 * * Repeat
 * @param callback 
 * @param seconds 
 * @returns 
 */
export function repeat(callback: () => void | Promise<void>, seconds: number): NodeJS.Timeout {
    return setInterval(async (): Promise<void> => {
        await callback();
    }, seconds * 1000);
}
