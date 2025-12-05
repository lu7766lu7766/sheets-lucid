import { TokenManager } from './TokenManager';
import { AuthenticationError } from '../errors';
import { AuthMode } from './AuthStrategy';
import { getGapi, initGapiClient, loadGoogleIdentityServices } from './GoogleApiLoader';
/**
 * Google OAuth2 Authentication
 */
export class GoogleAuth {
    constructor(clientId, scopes, tokenConfig) {
        Object.defineProperty(this, "mode", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: AuthMode.OAUTH2
        });
        Object.defineProperty(this, "tokenManager", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "clientId", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "scopes", {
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
        Object.defineProperty(this, "initPromise", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: null
        });
        Object.defineProperty(this, "tokenConfig", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        this.clientId = clientId;
        this.scopes = scopes.join(' ');
        this.tokenManager = new TokenManager();
        // Initialize token config with defaults
        this.tokenConfig = {
            expiresIn: 3600,
            refreshThreshold: 5 * 60 * 1000
        };
        // Validate and merge token config
        if (tokenConfig) {
            // Validate expiresIn
            if (tokenConfig.expiresIn !== undefined && tokenConfig.expiresIn !== null) {
                if (typeof tokenConfig.expiresIn !== 'number' || tokenConfig.expiresIn <= 0) {
                    throw new Error('auth.oauth.token.expiresIn must be a positive number or null');
                }
                this.tokenConfig.expiresIn = tokenConfig.expiresIn;
            }
            else if (tokenConfig.expiresIn === null) {
                this.tokenConfig.expiresIn = null;
            }
            // Validate refreshThreshold
            if (tokenConfig.refreshThreshold !== undefined) {
                if (tokenConfig.refreshThreshold <= 0) {
                    throw new Error('auth.oauth.token.refreshThreshold must be a positive number');
                }
                // If expiresIn is a number, validate refreshThreshold < expiresIn
                const expiresIn = this.tokenConfig.expiresIn ?? 3600;
                if (typeof expiresIn === 'number' && tokenConfig.refreshThreshold >= expiresIn * 1000) {
                    throw new Error('auth.oauth.token.refreshThreshold must be less than expiresIn');
                }
                this.tokenConfig.refreshThreshold = tokenConfig.refreshThreshold;
            }
        }
    }
    /**
     * Initialize Google API
     */
    async initialize() {
        if (this.isInitialized) {
            return;
        }
        if (this.initPromise) {
            return this.initPromise;
        }
        this.initPromise = this.doInitialize();
        return this.initPromise;
    }
    async doInitialize() {
        try {
            const gapi = getGapi();
            // Initialize gapi client (without API Key for OAuth2)
            await initGapiClient();
            // Restore token if exists
            const token = this.tokenManager.getAccessToken();
            if (token) {
                gapi.client.setToken({ access_token: token });
            }
            this.isInitialized = true;
        }
        catch (error) {
            this.initPromise = null;
            throw new AuthenticationError(`Failed to initialize Google API: ${error}`);
        }
    }
    /**
     * Sign in user
     */
    async signIn() {
        await this.initialize();
        // Load Google Identity Services dynamically
        await loadGoogleIdentityServices();
        const gapi = getGapi();
        return new Promise((resolve, reject) => {
            const tokenClient = google.accounts.oauth2.initTokenClient({
                client_id: this.clientId,
                scope: this.scopes,
                callback: (response) => {
                    if (response.error) {
                        reject(new AuthenticationError(response.error));
                        return;
                    }
                    if (response.access_token) {
                        // Use configured expiresIn, or fallback to Google's response
                        let expiresIn = this.tokenConfig.expiresIn;
                        // If not explicitly configured, use Google's response or default
                        if (expiresIn === undefined) {
                            expiresIn = response.expires_in || 3600;
                        }
                        // If configured as null, pass null for permanent login
                        this.tokenManager.setAccessToken(response.access_token, expiresIn);
                        gapi.client.setToken({ access_token: response.access_token });
                        resolve();
                    }
                    else {
                        reject(new AuthenticationError('No access token received'));
                    }
                }
            });
            tokenClient.requestAccessToken({ prompt: 'consent' });
        });
    }
    /**
     * Sign out user
     */
    async signOut() {
        const token = this.tokenManager.getAccessToken();
        const gapi = getGapi();
        if (token) {
            try {
                // Load Google Identity Services if needed
                await loadGoogleIdentityServices();
                google.accounts.oauth2.revoke(token, () => {
                    // Token revoked
                });
            }
            catch (error) {
                // Ignore errors during revoke
            }
            this.tokenManager.clearAccessToken();
            gapi.client.setToken(null);
        }
    }
    /**
     * Check if user is authenticated
     */
    isAuthenticated() {
        return this.tokenManager.hasValidToken();
    }
    /**
     * Get access token
     */
    getAccessToken() {
        return this.tokenManager.getAccessToken();
    }
    /**
     * Ensure user is authenticated
     * Uses configured refresh threshold
     */
    async ensureAuthenticated() {
        if (!this.isAuthenticated()) {
            throw new AuthenticationError('User is not authenticated. Please sign in first.');
        }
        // Check if token is expiring soon using configured threshold
        if (this.tokenManager.isTokenExpiringSoon(this.tokenConfig.refreshThreshold)) {
            // Try to refresh by signing in again
            await this.signIn();
        }
    }
    /**
     * Check if OAuth2 auth is available (AuthStrategy interface)
     */
    isAvailable() {
        return this.isInitialized;
    }
    /**
     * OAuth2 can perform write operations if authenticated (AuthStrategy interface)
     */
    canWrite() {
        return this.isAuthenticated();
    }
    /**
     * OAuth2 requires user action if not authenticated (AuthStrategy interface)
     */
    requiresUserAction() {
        return !this.isAuthenticated();
    }
}
