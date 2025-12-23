/**
 * * Sleep
 * @param seconds 
 * @returns 
 */
export function sleep(seconds: number): Promise<void> {
    return new Promise((resolve): void => {
        setTimeout(resolve, seconds * 1000);
    });
}
