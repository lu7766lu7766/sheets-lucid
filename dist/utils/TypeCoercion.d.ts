import type { ColumnDefinition } from '../types/SchemaTypes';
/**
 * Type coercion utilities
 * Convert between Google Sheets strings and TypeScript types
 */
/**
 * Coerce value from sheets (string) to TypeScript type
 */
export declare function coerceFromSheets(value: any, columnDef: ColumnDefinition): any;
/**
 * Coerce value to sheets (string) format
 */
export declare function coerceToSheets(value: any, columnDef: ColumnDefinition): any;
/**
 * Get default value for column type
 */
export declare function getDefaultValue(columnDef: ColumnDefinition): any;
//# sourceMappingURL=TypeCoercion.d.ts.map