/**
 * A1 Notation utilities
 * Helpers for working with Google Sheets A1 notation
 */
/**
 * Convert column index to letter (0 -> A, 1 -> B, 25 -> Z, 26 -> AA, etc.)
 */
export declare function columnIndexToLetter(index: number): string;
/**
 * Convert column letter to index (A -> 0, B -> 1, Z -> 25, AA -> 26, etc.)
 */
export declare function columnLetterToIndex(letter: string): number;
/**
 * Get A1 range for entire sheet
 */
export declare function getSheetRange(sheetName: string, maxColumn?: string): string;
/**
 * Get A1 range for specific row range
 */
export declare function getRowRange(sheetName: string, startRow: number, endRow: number, maxColumn?: string): string;
/**
 * Get A1 range for specific cell
 */
export declare function getCellRange(sheetName: string, row: number, column: string | number): string;
/**
 * Get A1 range for column
 */
export declare function getColumnRange(sheetName: string, column: string | number): string;
//# sourceMappingURL=A1Notation.d.ts.map