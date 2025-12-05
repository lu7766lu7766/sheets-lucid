import type { QueryState, PaginatedResult, SchemaDefinition } from '../types';
import { SheetsAdapter } from '../adapters/SheetsAdapter';
import { WhereClauseBuilder } from './WhereClause';
/**
 * Query Executor
 * Executes queries against Google Sheets
 */
export declare class QueryExecutor {
    private adapter;
    private schemas;
    private cache;
    private cacheTTL;
    private cacheEnabled;
    constructor(adapter: SheetsAdapter, schemas: Record<string, SchemaDefinition>, cacheConfig: {
        enabled: boolean;
        ttl: number;
    });
    /**
     * Execute SELECT query
     */
    select(state: QueryState, whereBuilder: WhereClauseBuilder): Promise<any[]>;
    /**
     * Apply WHERE, ORDER BY, LIMIT, OFFSET, SELECT
     */
    private applyTransformations;
    /**
     * Execute paginated query
     */
    paginate(state: QueryState, whereBuilder: WhereClauseBuilder, page: number, perPage: number): Promise<PaginatedResult<any>>;
    /**
     * Insert single record
     */
    insert(table: string, data: any): Promise<void>;
    /**
     * Insert multiple records
     */
    insertMany(table: string, records: any[]): Promise<void>;
    /**
     * Update records
     */
    update(state: QueryState, whereBuilder: WhereClauseBuilder, data: any): Promise<number>;
    /**
     * Delete records
     */
    delete(state: QueryState, whereBuilder: WhereClauseBuilder): Promise<number>;
    /**
     * Get primary key from schema
     */
    private getPrimaryKey;
    /**
     * Generate cache key
     */
    private getCacheKey;
    /**
     * Invalidate cache for table
     */
    private invalidateCache;
    /**
     * Clear all cache
     */
    clearCache(): void;
    /**
     * Clear cache for specific table
     */
    clearTableCache(table: string): void;
}
//# sourceMappingURL=QueryExecutor.d.ts.map