import { AuthMode, type AuthStrategy } from './AuthStrategy';
/**
 * API Key Authentication Strategy
 * Supports read-only access to public spreadsheets
 */
export declare class ApiKeyAuth implements AuthStrategy {
    readonly mode = AuthMode.API_KEY;
    private apiKey;
    private isInitialized;
    constructor(apiKey: string);
    /**
     * Initialize Google API with API Key
     */
    initialize(): Promise<void>;
    /**
     * Check if API Key auth is available
     */
    isAvailable(): boolean;
    /**
     * API Key cannot perform write operations
     */
    canWrite(): boolean;
    /**
     * API Key does not require user action
     */
    requiresUserAction(): boolean;
}
//# sourceMappingURL=ApiKeyAuth.d.ts.map