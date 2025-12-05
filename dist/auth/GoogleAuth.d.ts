import { AuthMode, type AuthStrategy } from './AuthStrategy';
/**
 * Google OAuth2 Authentication
 */
export declare class GoogleAuth implements AuthStrategy {
    readonly mode = AuthMode.OAUTH2;
    private tokenManager;
    private clientId;
    private scopes;
    private isInitialized;
    private initPromise;
    private tokenConfig;
    constructor(clientId: string, scopes: string[], tokenConfig?: {
        expiresIn?: number | null;
        refreshThreshold?: number;
    });
    /**
     * Initialize Google API
     */
    initialize(): Promise<void>;
    private doInitialize;
    /**
     * Sign in user
     */
    signIn(): Promise<void>;
    /**
     * Sign out user
     */
    signOut(): Promise<void>;
    /**
     * Check if user is authenticated
     */
    isAuthenticated(): boolean;
    /**
     * Get access token
     */
    getAccessToken(): string | null;
    /**
     * Ensure user is authenticated
     * Uses configured refresh threshold
     */
    ensureAuthenticated(): Promise<void>;
    /**
     * Check if OAuth2 auth is available (AuthStrategy interface)
     */
    isAvailable(): boolean;
    /**
     * OAuth2 can perform write operations if authenticated (AuthStrategy interface)
     */
    canWrite(): boolean;
    /**
     * OAuth2 requires user action if not authenticated (AuthStrategy interface)
     */
    requiresUserAction(): boolean;
}
//# sourceMappingURL=GoogleAuth.d.ts.map