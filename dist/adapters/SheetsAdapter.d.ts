import type { SchemaDefinition } from '../types/SchemaTypes';
import type { AuthManager } from '../auth/AuthManager';
/**
 * Google Sheets Adapter
 * Handles all interactions with Google Sheets API
 */
export declare class SheetsAdapter {
    private spreadsheetId;
    private schemas;
    private authManager;
    constructor(spreadsheetId: string, schemas: Record<string, SchemaDefinition>, authManager?: AuthManager);
    /**
     * Set auth manager (for dependency injection)
     */
    setAuthManager(authManager: AuthManager): void;
    /**
     * Ensure read permission
     */
    private ensureReadPermission;
    /**
     * Ensure write permission
     */
    private ensureWritePermission;
    /**
     * Get all data from a sheet
     */
    getSheet(sheetName: string): Promise<any[]>;
    /**
     * Get sheet ID by name
     */
    getSheetId(sheetName: string): Promise<number>;
    /**
     * Parse sheet data into records
     */
    private parseSheetData;
    /**
     * Append rows to sheet
     */
    appendRows(sheetName: string, rows: any[]): Promise<void>;
    /**
     * Update rows in sheet
     */
    updateRows(sheetName: string, updates: Array<{
        rowIndex: number;
        data: any;
    }>): Promise<void>;
    /**
     * Delete rows from sheet
     */
    deleteRows(sheetName: string, rowIndices: number[]): Promise<void>;
    /**
     * Get headers from sheet
     */
    getHeaders(sheetName: string): Promise<string[]>;
    /**
     * Get column values
     */
    getColumnValues(sheetName: string, columnName: string): Promise<any[]>;
    /**
     * Get max ID from sheet (for auto-increment)
     */
    getMaxId(sheetName: string, idColumn: string): Promise<number>;
    /**
     * Convert record to array based on headers
     */
    private recordToArray;
    /**
     * Extract a useful error message from various error shapes
     */
    private formatError;
    /**
     * Convert value to Sheets API format
     */
    private toSheetValue;
    /**
     * Clear sheet (keep headers)
     */
    clearSheet(sheetName: string): Promise<void>;
    /**
     * Create new sheet
     */
    createSheet(sheetName: string, headers: string[]): Promise<void>;
    /**
     * Ensure the Google Sheets client is available
     */
    private ensureSheetsClient;
}
//# sourceMappingURL=SheetsAdapter.d.ts.map