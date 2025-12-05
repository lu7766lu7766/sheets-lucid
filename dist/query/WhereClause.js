/**
 * Where Clause Builder
 * Builds and evaluates WHERE conditions
 */
export class WhereClauseBuilder {
    constructor() {
        Object.defineProperty(this, "clauses", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: []
        });
    }
    /**
     * Add WHERE clause
     */
    where(column, operator, value, type = 'AND') {
        // Support shorthand: where('id', 1) === where('id', '=', 1)
        if (value === undefined && operator !== 'NULL' && operator !== 'NOT NULL') {
            value = operator;
            operator = '=';
        }
        this.clauses.push({
            column,
            operator: operator,
            value,
            type
        });
        return this;
    }
    /**
     * Add OR WHERE clause
     */
    orWhere(column, operator, value) {
        return this.where(column, operator, value, 'OR');
    }
    /**
     * Add WHERE IN clause
     */
    whereIn(column, values) {
        return this.where(column, 'IN', values);
    }
    /**
     * Add WHERE NOT IN clause
     */
    whereNotIn(column, values) {
        return this.where(column, 'NOT IN', values);
    }
    /**
     * Add WHERE NULL clause
     */
    whereNull(column) {
        return this.where(column, 'NULL');
    }
    /**
     * Add WHERE NOT NULL clause
     */
    whereNotNull(column) {
        return this.where(column, 'NOT NULL');
    }
    /**
     * Add WHERE BETWEEN clause
     */
    whereBetween(column, values) {
        return this.where(column, 'BETWEEN', values);
    }
    /**
     * Add WHERE NOT BETWEEN clause
     */
    whereNotBetween(column, values) {
        return this.where(column, 'NOT BETWEEN', values);
    }
    /**
     * Get all where clauses
     */
    getClauses() {
        return this.clauses;
    }
    /**
     * Check if record matches all where clauses
     */
    matches(record) {
        if (this.clauses.length === 0) {
            return true;
        }
        let result = this.evaluateClause(record, this.clauses[0]);
        for (let i = 1; i < this.clauses.length; i++) {
            const clause = this.clauses[i];
            const clauseResult = this.evaluateClause(record, clause);
            if (clause.type === 'OR') {
                result = result || clauseResult;
            }
            else {
                result = result && clauseResult;
            }
        }
        return result;
    }
    /**
     * Evaluate single where clause
     */
    evaluateClause(record, clause) {
        const value = record[clause.column];
        switch (clause.operator) {
            case '=':
                return value == clause.value;
            case '!=':
                return value != clause.value;
            case '>':
                return value > clause.value;
            case '<':
                return value < clause.value;
            case '>=':
                return value >= clause.value;
            case '<=':
                return value <= clause.value;
            case 'IN':
                return Array.isArray(clause.value) && clause.value.includes(value);
            case 'NOT IN':
                return Array.isArray(clause.value) && !clause.value.includes(value);
            case 'NULL':
                return value === null || value === undefined || value === '';
            case 'NOT NULL':
                return value !== null && value !== undefined && value !== '';
            case 'BETWEEN':
                if (Array.isArray(clause.value) && clause.value.length === 2) {
                    return value >= clause.value[0] && value <= clause.value[1];
                }
                return false;
            case 'NOT BETWEEN':
                if (Array.isArray(clause.value) && clause.value.length === 2) {
                    return value < clause.value[0] || value > clause.value[1];
                }
                return true;
            default:
                return false;
        }
    }
}
