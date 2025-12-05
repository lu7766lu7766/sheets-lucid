import { ConnectionError, QueryError, AuthenticationRequiredError } from '../errors';
import { coerceFromSheets, coerceToSheets } from '../utils/TypeCoercion';
import { getSheetRange, getRowRange, getColumnRange } from '../utils/A1Notation';
import { getGapi } from '../auth/GoogleApiLoader';
/**
 * Google Sheets Adapter
 * Handles all interactions with Google Sheets API
 */
export class SheetsAdapter {
    constructor(spreadsheetId, schemas, authManager) {
        Object.defineProperty(this, "spreadsheetId", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "schemas", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "authManager", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: null
        });
        this.spreadsheetId = spreadsheetId;
        this.schemas = schemas;
        this.authManager = authManager || null;
    }
    /**
     * Set auth manager (for dependency injection)
     */
    setAuthManager(authManager) {
        this.authManager = authManager;
    }
    /**
     * Ensure read permission
     */
    async ensureReadPermission() {
        if (this.authManager) {
            await this.authManager.ensureReadPermission();
        }
        this.ensureSheetsClient();
    }
    /**
     * Ensure write permission
     */
    async ensureWritePermission() {
        if (this.authManager) {
            await this.authManager.ensureWritePermission();
        }
        this.ensureSheetsClient();
    }
    /**
     * Get all data from a sheet
     */
    async getSheet(sheetName) {
        try {
            await this.ensureReadPermission();
            const gapi = getGapi();
            const range = getSheetRange(sheetName);
            const response = await gapi.client.sheets.spreadsheets.values.get({
                spreadsheetId: this.spreadsheetId,
                range
            });
            return this.parseSheetData(sheetName, response.result.values || []);
        }
        catch (error) {
            if (error instanceof AuthenticationRequiredError) {
                throw error;
            }
            throw new ConnectionError(`Failed to read sheet "${sheetName}": ${this.formatError(error)}`);
        }
    }
    /**
     * Get sheet ID by name
     */
    async getSheetId(sheetName) {
        try {
            await this.ensureReadPermission();
            const gapi = getGapi();
            const response = await gapi.client.sheets.spreadsheets.get({
                spreadsheetId: this.spreadsheetId
            });
            const sheet = response.result.sheets?.find(s => s.properties?.title === sheetName);
            if (!sheet || !sheet.properties) {
                throw new Error(`Sheet "${sheetName}" not found`);
            }
            return sheet.properties.sheetId;
        }
        catch (error) {
            if (error instanceof AuthenticationRequiredError) {
                throw error;
            }
            throw new QueryError(`Failed to get sheet ID for "${sheetName}": ${this.formatError(error)}`);
        }
    }
    /**
     * Parse sheet data into records
     */
    parseSheetData(sheetName, values) {
        if (!values || values.length === 0) {
            return [];
        }
        const [headers, ...rows] = values;
        const schema = this.schemas[sheetName];
        return rows
            .filter(row => row.some(cell => cell !== '')) // Filter empty rows
            .map(row => {
            const record = {};
            headers.forEach((header, index) => {
                const value = row[index] !== undefined ? row[index] : '';
                const columnDef = schema?.columns[header];
                if (columnDef) {
                    record[header] = coerceFromSheets(value, columnDef);
                }
                else {
                    record[header] = value;
                }
            });
            return record;
        });
    }
    /**
     * Append rows to sheet
     */
    async appendRows(sheetName, rows) {
        try {
            await this.ensureWritePermission();
            const gapi = getGapi();
            const headers = await this.getHeaders(sheetName);
            const values = rows.map(row => this.recordToArray(sheetName, row, headers));
            await gapi.client.sheets.spreadsheets.values.append({
                spreadsheetId: this.spreadsheetId,
                range: `${sheetName}!A:A`,
                valueInputOption: 'USER_ENTERED',
                resource: {
                    values
                }
            });
        }
        catch (error) {
            if (error instanceof AuthenticationRequiredError) {
                throw error;
            }
            throw new QueryError(`Failed to append rows to "${sheetName}": ${this.formatError(error)}`);
        }
    }
    /**
     * Update rows in sheet
     */
    async updateRows(sheetName, updates) {
        try {
            await this.ensureWritePermission();
            const headers = await this.getHeaders(sheetName);
            const sheetId = await this.getSheetId(sheetName);
            // Use batchUpdate for better performance
            const requests = updates.map(({ rowIndex, data }) => {
                const values = [this.recordToArray(sheetName, data, headers)];
                const range = getRowRange(sheetName, rowIndex, rowIndex);
                return {
                    updateCells: {
                        range: {
                            sheetId,
                            startRowIndex: rowIndex - 1,
                            endRowIndex: rowIndex,
                            startColumnIndex: 0,
                            endColumnIndex: headers.length
                        },
                        rows: [{
                                values: values[0].map(value => ({
                                    userEnteredValue: this.toSheetValue(value)
                                }))
                            }],
                        fields: 'userEnteredValue'
                    }
                };
            });
            const gapi = getGapi();
            await gapi.client.sheets.spreadsheets.batchUpdate({
                spreadsheetId: this.spreadsheetId,
                resource: {
                    requests
                }
            });
        }
        catch (error) {
            if (error instanceof AuthenticationRequiredError) {
                throw error;
            }
            throw new QueryError(`Failed to update rows in "${sheetName}": ${this.formatError(error)}`);
        }
    }
    /**
     * Delete rows from sheet
     */
    async deleteRows(sheetName, rowIndices) {
        try {
            await this.ensureWritePermission();
            const gapi = getGapi();
            const sheetId = await this.getSheetId(sheetName);
            // Sort in descending order to delete from bottom to top
            const sortedIndices = [...rowIndices].sort((a, b) => b - a);
            const requests = sortedIndices.map(index => ({
                deleteDimension: {
                    range: {
                        sheetId,
                        dimension: 'ROWS',
                        startIndex: index - 1, // 0-indexed
                        endIndex: index
                    }
                }
            }));
            await gapi.client.sheets.spreadsheets.batchUpdate({
                spreadsheetId: this.spreadsheetId,
                resource: {
                    requests
                }
            });
        }
        catch (error) {
            if (error instanceof AuthenticationRequiredError) {
                throw error;
            }
            throw new QueryError(`Failed to delete rows from "${sheetName}": ${this.formatError(error)}`);
        }
    }
    /**
     * Get headers from sheet
     */
    async getHeaders(sheetName) {
        try {
            await this.ensureReadPermission();
            const gapi = getGapi();
            const range = `${sheetName}!1:1`;
            const response = await gapi.client.sheets.spreadsheets.values.get({
                spreadsheetId: this.spreadsheetId,
                range
            });
            return response.result.values?.[0] || [];
        }
        catch (error) {
            if (error instanceof AuthenticationRequiredError) {
                throw error;
            }
            throw new ConnectionError(`Failed to read headers from "${sheetName}": ${this.formatError(error)}`);
        }
    }
    /**
     * Get column values
     */
    async getColumnValues(sheetName, columnName) {
        try {
            await this.ensureReadPermission();
            const gapi = getGapi();
            const headers = await this.getHeaders(sheetName);
            const columnIndex = headers.indexOf(columnName);
            if (columnIndex === -1) {
                return [];
            }
            const columnLetter = String.fromCharCode(65 + columnIndex);
            const range = getColumnRange(sheetName, columnLetter);
            const response = await gapi.client.sheets.spreadsheets.values.get({
                spreadsheetId: this.spreadsheetId,
                range
            });
            const values = response.result.values || [];
            // Skip header row
            return values.slice(1).map(row => row[0]);
        }
        catch (error) {
            if (error instanceof AuthenticationRequiredError) {
                throw error;
            }
            throw new QueryError(`Failed to read column "${columnName}" from "${sheetName}": ${this.formatError(error)}`);
        }
    }
    /**
     * Get max ID from sheet (for auto-increment)
     */
    async getMaxId(sheetName, idColumn) {
        const values = await this.getColumnValues(sheetName, idColumn);
        const numbers = values
            .filter(v => v !== '' && !isNaN(Number(v)))
            .map(v => Number(v));
        return numbers.length > 0 ? Math.max(...numbers) : 0;
    }
    /**
     * Convert record to array based on headers
     */
    recordToArray(sheetName, record, headers) {
        const schema = this.schemas[sheetName];
        return headers.map(header => {
            const value = record[header];
            const columnDef = schema?.columns[header];
            if (columnDef) {
                return coerceToSheets(value, columnDef);
            }
            return value !== undefined ? value : '';
        });
    }
    /**
     * Extract a useful error message from various error shapes
     */
    formatError(error) {
        if (!error)
            return 'Unknown error';
        if (typeof error === 'string')
            return error;
        const gapiMessage = error?.result?.error?.message;
        if (gapiMessage)
            return gapiMessage;
        if (error?.message)
            return error.message;
        if (error?.details)
            return error.details;
        if (error?.statusText)
            return error.statusText;
        try {
            return JSON.stringify(error);
        }
        catch {
            return String(error);
        }
    }
    /**
     * Convert value to Sheets API format
     */
    toSheetValue(value) {
        if (value === null || value === undefined || value === '') {
            return { stringValue: '' };
        }
        if (typeof value === 'number') {
            return { numberValue: value };
        }
        if (typeof value === 'boolean') {
            return { boolValue: value };
        }
        return { stringValue: value.toString() };
    }
    /**
     * Clear sheet (keep headers)
     */
    async clearSheet(sheetName) {
        try {
            await this.ensureWritePermission();
            const gapi = getGapi();
            const range = `${sheetName}!A2:ZZ`;
            await gapi.client.sheets.spreadsheets.values.clear({
                spreadsheetId: this.spreadsheetId,
                range,
                resource: {}
            });
        }
        catch (error) {
            if (error instanceof AuthenticationRequiredError) {
                throw error;
            }
            throw new QueryError(`Failed to clear sheet "${sheetName}": ${this.formatError(error)}`);
        }
    }
    /**
     * Create new sheet
     */
    async createSheet(sheetName, headers) {
        try {
            await this.ensureWritePermission();
            const gapi = getGapi();
            // Create sheet
            await gapi.client.sheets.spreadsheets.batchUpdate({
                spreadsheetId: this.spreadsheetId,
                resource: {
                    requests: [{
                            addSheet: {
                                properties: {
                                    title: sheetName
                                }
                            }
                        }]
                }
            });
            // Add headers
            await gapi.client.sheets.spreadsheets.values.update({
                spreadsheetId: this.spreadsheetId,
                range: `${sheetName}!A1`,
                valueInputOption: 'USER_ENTERED',
                resource: {
                    values: [headers]
                }
            });
        }
        catch (error) {
            if (error instanceof AuthenticationRequiredError) {
                throw error;
            }
            throw new QueryError(`Failed to create sheet "${sheetName}": ${this.formatError(error)}`);
        }
    }
    /**
     * Ensure the Google Sheets client is available
     */
    ensureSheetsClient() {
        const gapi = getGapi();
        if (!gapi || !gapi.client || !gapi.client.sheets) {
            throw new ConnectionError('Google API client is not initialized. Call db.initialize() and ensure sign-in before making requests.');
        }
    }
}
