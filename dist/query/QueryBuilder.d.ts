import type { QueryState, OrderDirection, Operator, PaginatedResult } from '../types';
import { WhereClauseBuilder } from './WhereClause';
import { QueryExecutor } from './QueryExecutor';
/**
 * Query Builder
 * Fluent API for building queries
 */
export declare class QueryBuilder {
    protected state: QueryState;
    protected whereBuilder: WhereClauseBuilder;
    protected executor: QueryExecutor;
    constructor(table: string, executor: QueryExecutor);
    /**
     * Set executor (used by Database integration)
     */
    setExecutor(executor: QueryExecutor): void;
    /**
     * Get executor
     */
    getExecutor(): QueryExecutor;
    /**
     * Specify columns to select
     */
    select(columns: string[] | '*'): this;
    /**
     * Add WHERE clause
     */
    where(column: string, operator: Operator | any, value?: any): this;
    /**
     * Add OR WHERE clause
     */
    orWhere(column: string, operator: Operator | any, value?: any): this;
    /**
     * Add WHERE IN clause
     */
    whereIn(column: string, values: any[]): this;
    /**
     * Add WHERE NOT IN clause
     */
    whereNotIn(column: string, values: any[]): this;
    /**
     * Add WHERE NULL clause
     */
    whereNull(column: string): this;
    /**
     * Add WHERE NOT NULL clause
     */
    whereNotNull(column: string): this;
    /**
     * Add WHERE BETWEEN clause
     */
    whereBetween(column: string, values: [any, any]): this;
    /**
     * Add WHERE NOT BETWEEN clause
     */
    whereNotBetween(column: string, values: [any, any]): this;
    /**
     * Add ORDER BY clause
     */
    orderBy(column: string, direction?: OrderDirection): this;
    /**
     * Set LIMIT
     */
    limit(count: number): this;
    /**
     * Set OFFSET
     */
    offset(count: number): this;
    /**
     * Enable caching for this query
     */
    cache(ttl?: number): this;
    /**
     * Get first result
     */
    first(): Promise<any | null>;
    /**
     * Get all results
     */
    get(): Promise<any[]>;
    /**
     * Get paginated results
     */
    paginate(page?: number, perPage?: number): Promise<PaginatedResult<any>>;
    /**
     * Count results
     */
    count(column?: string): Promise<number>;
    /**
     * Insert data
     */
    insert(data: any): Promise<void>;
    /**
     * Insert many records
     */
    insertMany(data: any[]): Promise<void>;
    /**
     * Update records
     */
    update(data: any): Promise<number>;
    /**
     * Delete records
     */
    delete(): Promise<number>;
    /**
     * Get query state
     */
    getState(): QueryState;
    /**
     * Get where builder
     */
    getWhereBuilder(): WhereClauseBuilder;
    /**
     * Clone query builder
     */
    clone(): QueryBuilder;
}
//# sourceMappingURL=QueryBuilder.d.ts.map