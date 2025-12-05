import type { WhereClause as IWhereClause, Operator } from '../types/QueryTypes';
/**
 * Where Clause Builder
 * Builds and evaluates WHERE conditions
 */
export declare class WhereClauseBuilder {
    private clauses;
    /**
     * Add WHERE clause
     */
    where(column: string, operator: Operator | any, value?: any, type?: 'AND' | 'OR'): this;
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
     * Get all where clauses
     */
    getClauses(): IWhereClause[];
    /**
     * Check if record matches all where clauses
     */
    matches(record: any): boolean;
    /**
     * Evaluate single where clause
     */
    private evaluateClause;
}
//# sourceMappingURL=WhereClause.d.ts.map