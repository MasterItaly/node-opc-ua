/**
 * * Log Object
 * @param obj 
 * @returns 
 */
export function logObject<T extends Record<string, any>>(obj: T): string {
    const seen = new WeakSet();

    function replacer(key: string, value: any): any {
        if (typeof value === 'function') {
            return undefined;
        }

        if (value === undefined) {
            return undefined;
        }

        if (typeof value === 'object' && value !== null) {
            if (seen.has(value)) {
                return undefined;
            }

            seen.add(value);
        }

        return value;
    }

    return JSON.stringify(obj, replacer, 2);
}
