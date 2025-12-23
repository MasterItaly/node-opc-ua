import dayjs, { Dayjs } from 'dayjs';

/**
 * * Util - DayJs
 */
export class DayJsUtil {
    public static readonly DEFAULT_FORMAT: string = 'YYYY/MM/DD HH:mm:ss-SSS';

    /**
     * * Now
     * @returns
     */
    public static now(): Dayjs {
        return dayjs();
    }

    /**
     * * Converts various date types to a formatted string
     * @param value Date | number | string | Dayjs
     * @param format string
     * @returns string
     */
    public static asString(
        value: Date | number | string | Dayjs,
        format: string = DayJsUtil.DEFAULT_FORMAT,
    ): string {
        let d: Dayjs;

        if (dayjs.isDayjs(value)) {
            d = value;
        } else if (value instanceof Date) {
            d = dayjs(value);
        } else if (typeof value === 'number') {
            d = dayjs(value);
        } else if (typeof value === 'string') {
            d = dayjs(value);
        } else {
            d = dayjs();
        }

        return d.format(format);
    }

    /**
     * * Now As String
     * @param format
     * @returns
     */
    public static nowAsString(format: string = DayJsUtil.DEFAULT_FORMAT): string {
        return dayjs().format(format);
    }

    /**
     * * Add
     * @param date
     * @param value
     * @param unit
     * @returns
     */
    public static add(
        date: Dayjs,
        value: number,
        unit: dayjs.ManipulateType = 'day',
    ): Dayjs {
        return date.add(value, unit);
    }

    /**
     * * Subtract
     * @param date
     * @param value
     * @param unit
     * @returns
     */
    public static subtract(
        date: Dayjs,
        value: number,
        unit: dayjs.ManipulateType = 'day',
    ): Dayjs {
        return date.subtract(value, unit);
    }

    /**
     * * Format
     * @param date
     * @param format
     * @returns
     */
    public static format(date: Dayjs, format: string): string {
        return date.format(format);
    }

    /**
     * * Diff
     * @param date1
     * @param date2
     * @param unit
     * @returns
     */
    public static diff(
        date1: Dayjs,
        date2?: Date | Dayjs | number | string | null,
        unit: dayjs.ManipulateType = 'millisecond',
        float: boolean = false,
    ): number {
        return date1.diff(date2, unit, float);
    }

    /**
     * * Is Before
     * @param date1
     * @param date2
     * @returns
     */
    public static isBefore(date1: Dayjs, date2: Dayjs): boolean {
        return date1.isBefore(date2);
    }

    /**
     * * Is After
     * @param date1
     * @param date2
     * @returns
     */
    public static isAfter(date1: Dayjs, date2: Dayjs): boolean {
        return date1.isAfter(date2);
    }

    /**
     * * Clone
     * @param date
     * @returns
     */
    public static clone(date: Dayjs): Dayjs {
        return date.clone();
    }
}
