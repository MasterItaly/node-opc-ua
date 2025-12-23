/**
 * * 
 * @param enumObj 
 * @param key 
 * @returns 
 */
export function getEnumValueByKey<T extends { [key: string]: string | number; }>(
    enumObj: T,
    key: string
): T[keyof T] | null {
    if (key in enumObj) {
        return enumObj[key as keyof T];
    }

    return null;
}
