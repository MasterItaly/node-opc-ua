/**
 * * 
 * @param enumObj 
 * @param value 
 * @returns 
 */
export function getEnumKeyByValue<T extends { [key: string]: string | number; }>(
    enumObj: T,
    value: string | number
): keyof T | null {
    for (const key in enumObj) {
        if (enumObj[key] === value) {
            return key as keyof T;
        }
    }

    return null;
}
