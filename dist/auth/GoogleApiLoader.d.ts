/**
 * Google API Loader
 * Handles loading of Google API scripts dynamically
 */
/**
 * Load Google Identity Services (GSI) script dynamically
 */
export declare function loadGoogleIdentityServices(): Promise<void>;
/**
 * Get gapi instance (already imported from gapi-script)
 */
export declare function getGapi(): typeof globalThis.gapi;
/**
 * Initialize gapi client
 */
export declare function initGapiClient(config?: {
    apiKey?: string;
}): Promise<void>;
//# sourceMappingURL=GoogleApiLoader.d.ts.map