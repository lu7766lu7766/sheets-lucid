import { WhereClauseBuilder } from './WhereClause';
/**
 * Query Builder
 * Fluent API for building queries
 */
export class QueryBuilder {
    constructor(table, executor) {
        Object.defineProperty(this, "state", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "whereBuilder", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "executor", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        this.state = {
            table,
            select: undefined,
            where: undefined,
            orderBy: undefined,
            limit: undefined,
            offset: undefined,
            cache: undefined,
            cacheTTL: undefined
        };
        this.whereBuilder = new WhereClauseBuilder();
        this.executor = executor;
    }
    /**
     * Set executor (used by Database integration)
     */
    setExecutor(executor) {
        this.executor = executor;
    }
    /**
     * Get executor
     */
    getExecutor() {
        return this.executor;
    }
    /**
     * Specify columns to select
     */
    select(columns) {
        this.state.select = columns === '*' ? undefined : columns;
        return this;
    }
    /**
     * Add WHERE clause
     */
    where(column, operator, value) {
        this.whereBuilder.where(column, operator, value);
        this.state.where = this.whereBuilder.getClauses();
        return this;
    }
    /**
     * Add OR WHERE clause
     */
    orWhere(column, operator, value) {
        this.whereBuilder.orWhere(column, operator, value);
        this.state.where = this.whereBuilder.getClauses();
        return this;
    }
    /**
     * Add WHERE IN clause
     */
    whereIn(column, values) {
        this.whereBuilder.whereIn(column, values);
        this.state.where = this.whereBuilder.getClauses();
        return this;
    }
    /**
     * Add WHERE NOT IN clause
     */
    whereNotIn(column, values) {
        this.whereBuilder.whereNotIn(column, values);
        this.state.where = this.whereBuilder.getClauses();
        return this;
    }
    /**
     * Add WHERE NULL clause
     */
    whereNull(column) {
        this.whereBuilder.whereNull(column);
        this.state.where = this.whereBuilder.getClauses();
        return this;
    }
    /**
     * Add WHERE NOT NULL clause
     */
    whereNotNull(column) {
        this.whereBuilder.whereNotNull(column);
        this.state.where = this.whereBuilder.getClauses();
        return this;
    }
    /**
     * Add WHERE BETWEEN clause
     */
    whereBetween(column, values) {
        this.whereBuilder.whereBetween(column, values);
        this.state.where = this.whereBuilder.getClauses();
        return this;
    }
    /**
     * Add WHERE NOT BETWEEN clause
     */
    whereNotBetween(column, values) {
        this.whereBuilder.whereNotBetween(column, values);
        this.state.where = this.whereBuilder.getClauses();
        return this;
    }
    /**
     * Add ORDER BY clause
     */
    orderBy(column, direction = 'asc') {
        if (!this.state.orderBy) {
            this.state.orderBy = [];
        }
        this.state.orderBy.push({ column, direction });
        return this;
    }
    /**
     * Set LIMIT
     */
    limit(count) {
        this.state.limit = count;
        return this;
    }
    /**
     * Set OFFSET
     */
    offset(count) {
        this.state.offset = count;
        return this;
    }
    /**
     * Enable caching for this query
     */
    cache(ttl) {
        this.state.cache = true;
        this.state.cacheTTL = ttl;
        return this;
    }
    /**
     * Get first result
     */
    async first() {
        const results = await this.limit(1).get();
        return results.length > 0 ? results[0] : null;
    }
    /**
     * Get all results
     */
    async get() {
        return this.executor.select(this.state, this.whereBuilder);
    }
    /**
     * Get paginated results
     */
    async paginate(page = 1, perPage = 20) {
        return this.executor.paginate(this.state, this.whereBuilder, page, perPage);
    }
    /**
     * Count results
     */
    async count(column = '*') {
        const results = await this.executor.select(this.state, this.whereBuilder);
        return results.length;
    }
    /**
     * Insert data
     */
    async insert(data) {
        return this.executor.insert(this.state.table, data);
    }
    /**
     * Insert many records
     */
    async insertMany(data) {
        return this.executor.insertMany(this.state.table, data);
    }
    /**
     * Update records
     */
    async update(data) {
        return this.executor.update(this.state, this.whereBuilder, data);
    }
    /**
     * Delete records
     */
    async delete() {
        return this.executor.delete(this.state, this.whereBuilder);
    }
    /**
     * Get query state
     */
    getState() {
        return { ...this.state };
    }
    /**
     * Get where builder
     */
    getWhereBuilder() {
        return this.whereBuilder;
    }
    /**
     * Clone query builder
     */
    clone() {
        const cloned = new QueryBuilder(this.state.table, this.executor);
        cloned.state = { ...this.state };
        cloned.whereBuilder = Object.create(Object.getPrototypeOf(this.whereBuilder), Object.getOwnPropertyDescriptors(this.whereBuilder));
        return cloned;
    }
}
