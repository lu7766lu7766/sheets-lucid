import { AuthMode, type AuthStrategy } from './AuthStrategy';
import { GoogleAuth } from './GoogleAuth';
/**
 * AuthManager Configuration
 */
export interface AuthManagerConfig {
    apiKey?: string;
    oauth?: {
        clientId: string;
        scopes: string[];
        token?: {
            expiresIn?: number | null;
            refreshThreshold?: number;
        };
    };
    preferredMode?: AuthMode;
}
/**
 * Authentication Manager
 * Manages multiple authentication strategies and switches between them
 */
export declare class AuthManager {
    private strategies;
    private currentStrategy;
    private config;
    private pendingAuthPromise;
    constructor(config: AuthManagerConfig);
    /**
     * Initialize available authentication strategies
     */
    private initializeStrategies;
    /**
     * Initialize the auth manager
     * Prioritizes API Key (fast, no user interaction) over OAuth2
     */
    initialize(): Promise<void>;
    /**
     * Ensure read permission
     * Uses current strategy if available
     */
    ensureReadPermission(): Promise<void>;
    /**
     * Ensure write permission
     * Throws AuthenticationRequiredError if current strategy cannot write
     */
    ensureWritePermission(): Promise<void>;
    /**
     * Sign in with OAuth2
     */
    signIn(): Promise<void>;
    /**
     * Sign out
     */
    signOut(): Promise<void>;
    /**
     * Check if authenticated (can write)
     */
    isAuthenticated(): boolean;
    /**
     * Get current authentication mode
     */
    getCurrentMode(): AuthMode | null;
    /**
     * Get current strategy
     */
    getCurrentStrategy(): AuthStrategy | null;
    /**
     * Manually switch to a specific authentication mode
     */
    switchToMode(mode: AuthMode): Promise<void>;
    /**
     * Get OAuth2 strategy (for backward compatibility)
     */
    getOAuth2Strategy(): GoogleAuth | null;
}
//# sourceMappingURL=AuthManager.d.ts.map