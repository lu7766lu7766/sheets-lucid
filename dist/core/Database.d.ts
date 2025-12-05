import type { SheetsORMConfig } from '../types';
import { GoogleAuth } from '../auth/GoogleAuth';
import { AuthManager } from '../auth/AuthManager';
import { SheetsAdapter } from '../adapters/SheetsAdapter';
import { QueryBuilder } from '../query/QueryBuilder';
import { QueryExecutor } from '../query/QueryExecutor';
/**
 * Database
 * Main entry point for the ORM
 */
export declare class Database {
    private config;
    private authManager;
    private adapter;
    private executor;
    private static instance;
    constructor(config: SheetsORMConfig);
    /**
     * Initialize database (load gapi, authenticate, etc.)
     */
    initialize(): Promise<void>;
    /**
     * Get authentication manager
     */
    getAuthManager(): AuthManager;
    /**
     * Get authentication instance (backward compatibility)
     * @deprecated Use getAuthManager() instead
     */
    getAuth(): GoogleAuth;
    /**
     * Get query builder for table
     */
    from(table: string): QueryBuilder;
    /**
     * Get query builder for table (alias)
     */
    table(table: string): QueryBuilder;
    /**
     * Get configuration
     */
    getConfig(): SheetsORMConfig;
    /**
     * Get sheets adapter
     */
    getAdapter(): SheetsAdapter;
    /**
     * Get query executor
     */
    getExecutor(): QueryExecutor;
    /**
     * Clear cache
     */
    clearCache(): void;
    /**
     * Get global database instance
     */
    static getInstance(): Database;
    /**
     * Integrate with BaseModel
     */
    private integrateWithBaseModel;
}
//# sourceMappingURL=Database.d.ts.map