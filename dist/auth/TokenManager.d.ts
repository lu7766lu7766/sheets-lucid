/**
 * Token Manager
 * Manages access token storage and retrieval
 */
export declare class TokenManager {
    private static readonly TOKEN_KEY;
    private static readonly TOKEN_EXPIRY_KEY;
    private static readonly PERMANENT_EXPIRY;
    /**
     * Store access token
     * @param token Access token string
     * @param expiresIn Expiration time in seconds, null = never expires, undefined = use default 3600
     */
    setAccessToken(token: string, expiresIn?: number | null): void;
    /**
     * Get access token
     * Returns null if token expired (but not if it's permanent)
     */
    getAccessToken(): string | null;
    /**
     * Clear access token
     */
    clearAccessToken(): void;
    /**
     * Check if token exists and is valid
     */
    hasValidToken(): boolean;
    /**
     * Get time until token expires (in milliseconds)
     * Returns Infinity for permanent tokens
     */
    getTimeUntilExpiry(): number;
    /**
     * Check if token is about to expire
     * Returns false for permanent tokens
     * @param threshold Threshold in milliseconds (default: 5 minutes)
     */
    isTokenExpiringSoon(threshold?: number): boolean;
}
//# sourceMappingURL=TokenManager.d.ts.map