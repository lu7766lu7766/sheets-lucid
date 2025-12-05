import type { ColumnDefinition, ColumnType } from '../types/SchemaTypes';
/**
 * Column Builder
 * Fluent API for defining column schema
 */
export declare class ColumnBuilder<T = any> {
    private definition;
    constructor(type: ColumnType);
    /**
     * Mark as primary key
     */
    primary(): this;
    /**
     * Enable auto increment
     */
    autoIncrement(): this;
    /**
     * Mark as required
     */
    required(): this;
    /**
     * Mark as nullable
     */
    nullable(): this;
    /**
     * Set default value
     */
    default(value: any): this;
    /**
     * Mark as unique
     */
    unique(): this;
    /**
     * Set minimum length (for strings)
     */
    minLength(min: number): this;
    /**
     * Set maximum length (for strings)
     */
    maxLength(max: number): this;
    /**
     * Set pattern (for strings)
     */
    pattern(regex: RegExp, message?: string): this;
    /**
     * Validate email format
     */
    email(): this;
    /**
     * Set minimum value (for numbers)
     */
    min(min: number): this;
    /**
     * Set maximum value (for numbers)
     */
    max(max: number): this;
    /**
     * Mark as integer
     */
    integer(): this;
    /**
     * Set minimum items (for arrays)
     */
    minItems(min: number): this;
    /**
     * Set maximum items (for arrays)
     */
    maxItems(max: number): this;
    /**
     * Auto-create timestamp (for dateTime)
     */
    autoCreate(): this;
    /**
     * Auto-update timestamp (for dateTime)
     */
    autoUpdate(): this;
    /**
     * Build column definition
     */
    build(): ColumnDefinition;
}
/**
 * Schema column type builders
 */
export declare class Schema {
    /**
     * String column
     */
    static string(): ColumnBuilder<string>;
    /**
     * Number column
     */
    static number(): ColumnBuilder<number>;
    /**
     * Boolean column
     */
    static boolean(): ColumnBuilder<boolean>;
    /**
     * DateTime column
     */
    static dateTime(): ColumnBuilder<Date>;
    /**
     * Date column
     */
    static date(): ColumnBuilder<Date>;
    /**
     * Time column
     */
    static time(): ColumnBuilder<string>;
    /**
     * JSON column
     */
    static json(): ColumnBuilder<any>;
    /**
     * Array column
     */
    static array(type: ColumnBuilder<any>): ColumnBuilder<any[]>;
    /**
     * Enum column
     */
    static enum<T extends readonly any[]>(values: T): ColumnBuilder<T[number]>;
    /**
     * Text column (long string)
     */
    static text(): ColumnBuilder<string>;
    /**
     * Create schema definition
     */
    static create(columns: Record<string, ColumnBuilder<any>>): {
        columns: Record<string, ColumnDefinition>;
    };
}
//# sourceMappingURL=Column.d.ts.map