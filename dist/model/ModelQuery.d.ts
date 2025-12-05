import { QueryBuilder } from "../query/QueryBuilder";
import type { OrderDirection, Operator, PaginatedResult } from "../types";
import type { ModelConstructor, Serialized } from "../types/ModelTypes";
/**
 * Model Query Builder
 * Extends QueryBuilder with model-specific features
 */
export declare class ModelQuery<T extends ModelConstructor = ModelConstructor> extends QueryBuilder {
    private modelClass;
    private preloadRelations;
    private withTrashedFlag;
    private onlyTrashedFlag;
    constructor(modelClass: T);
    /**
     * Apply scope
     */
    apply(scopeName: string): this;
    /**
     * Preload relationships
     */
    preload<K extends keyof InstanceType<T> & string>(relation: K): this;
    /**
     * Include soft-deleted records
     */
    withTrashed(): this;
    /**
     * Only get soft-deleted records
     */
    onlyTrashed(): this;
    /**
     * Override where to support model columns
     */
    where(column: string, operator: Operator | any, value?: any): this;
    /**
     * Override orderBy
     */
    orderBy(column: string, direction?: OrderDirection): this;
    /**
     * Get first result as model instance
     */
    first(): Promise<any | null>;
    /**
     * Get all results as model instances
     */
    get(): Promise<InstanceType<T>[]>;
    /**
     * Get paginated results as model instances
     */
    paginate(page?: number, perPage?: number): Promise<PaginatedResult<InstanceType<T>>>;
    /**
     * Serialize model instances to plain JSON objects
     */
    private serializeInstances;
    /**
     * Get all results as plain JSON objects
     * Automatically serializes preloaded relations
     */
    toArray(): Promise<Serialized<InstanceType<T>>[]>;
    /**
     * Get first result as plain JSON object
     * Automatically serializes preloaded relations
     */
    firstToArray(): Promise<Serialized<InstanceType<T>> | null>;
    /**
     * Get paginated results as plain JSON objects
     * Automatically serializes preloaded relations
     */
    paginateToArray(page?: number, perPage?: number): Promise<PaginatedResult<Serialized<InstanceType<T>>>>;
    /**
     * Apply soft delete constraints
     */
    private applySoftDeleteConstraints;
    /**
     * Hydrate plain object into model instance
     */
    private hydrate;
    /**
     * Eager load relationships
     */
    private eagerLoad;
    /**
     * Load relation for instances
     */
    private loadRelation;
    /**
     * Clone query
     */
    clone(): ModelQuery<T>;
}
//# sourceMappingURL=ModelQuery.d.ts.map