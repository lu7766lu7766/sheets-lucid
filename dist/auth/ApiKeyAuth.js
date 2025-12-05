import { AuthMode } from './AuthStrategy';
import { AuthenticationError } from '../errors';
import { initGapiClient } from './GoogleApiLoader';
/**
 * API Key Authentication Strategy
 * Supports read-only access to public spreadsheets
 */
export class ApiKeyAuth {
    constructor(apiKey) {
        Object.defineProperty(this, "mode", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: AuthMode.API_KEY
        });
        Object.defineProperty(this, "apiKey", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "isInitialized", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: false
        });
        this.apiKey = apiKey;
    }
    /**
     * Initialize Google API with API Key
     */
    async initialize() {
        if (this.isInitialized) {
            return;
        }
        if (!this.apiKey) {
            throw new AuthenticationError('API Key is not configured');
        }
        try {
            // Initialize gapi client with API Key
            await initGapiClient({ apiKey: this.apiKey });
            this.isInitialized = true;
        }
        catch (error) {
            throw new AuthenticationError(`Failed to initialize API Key authentication: ${error}`);
        }
    }
    /**
     * Check if API Key auth is available
     */
    isAvailable() {
        return this.isInitialized && !!this.apiKey;
    }
    /**
     * API Key cannot perform write operations
     */
    canWrite() {
        return false;
    }
    /**
     * API Key does not require user action
     */
    requiresUserAction() {
        return false;
    }
}
