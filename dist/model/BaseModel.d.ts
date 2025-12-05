import type { HookType, ModelConstructor } from '../types/ModelTypes';
import { ModelQuery } from './ModelQuery';
/**
 * Base Model
 * Active Record pattern implementation
 */
export declare class BaseModel {
    static table: string;
    static softDeletes: boolean;
    static hidden: string[];
    static scopes: Record<string, (query: ModelQuery) => ModelQuery>;
    private $attributes;
    private $original;
    private $exists;
    private $dirty;
    private $relations;
    /**
     * Get query builder for this model
     */
    static query<T extends ModelConstructor>(this: T): ModelQuery<T>;
    /**
     * Find all records
     */
    static all<T extends typeof BaseModel>(this: T): Promise<InstanceType<T>[]>;
    /**
     * Find record by ID
     */
    static find<T extends typeof BaseModel>(this: T, id: any): Promise<InstanceType<T> | null>;
    /**
     * Find record by ID or fail
     */
    static findOrFail<T extends typeof BaseModel>(this: T, id: any): Promise<InstanceType<T>>;
    /**
     * Find record by column value
     */
    static findBy<T extends typeof BaseModel>(this: T, column: string, value: any): Promise<InstanceType<T> | null>;
    /**
     * Create new record
     */
    static create<T extends typeof BaseModel>(this: T, data: any): Promise<InstanceType<T>>;
    /**
     * Create many records
     */
    static createMany<T extends typeof BaseModel>(this: T, records: any[]): Promise<InstanceType<T>[]>;
    /**
     * Get primary key column name
     */
    static getPrimaryKey(): string;
    /**
     * Get column metadata
     */
    static getColumnMetadata(): Record<string, any>;
    /**
     * Get hook metadata
     */
    static getHookMetadata(): Record<HookType, Function[]>;
    /**
     * Get relation metadata
     */
    static getRelationMetadata(): Record<string, any>;
    /**
     * Register relation
     */
    static registerRelation(name: string, config: any): void;
    /**
     * Register column
     */
    static registerColumn(propertyKey: string, options?: any): void;
    /**
     * Register hook
     */
    static registerHook(hookType: HookType, handler: Function): void;
    /**
     * Run hooks
     */
    static runHooks<T extends BaseModel>(hookType: HookType, instance: T): Promise<void>;
    /**
     * Clear cache for this model
     */
    static clearCache(): void;
    /**
     * Fill model with data
     */
    fill(data: Record<string, any>): this;
    /**
     * Merge data (only specified fields)
     */
    merge(data: Record<string, any>): this;
    /**
     * Save model
     */
    save(): Promise<this>;
    /**
     * Delete model
     */
    delete(): Promise<void>;
    /**
     * Force delete (ignore soft deletes)
     */
    forceDelete(): Promise<void>;
    /**
     * Restore soft-deleted model
     */
    restore(): Promise<void>;
    /**
     * Refresh model from database
     */
    refresh(): Promise<this>;
    /**
     * Load relationship
     */
    load(relation: string): Promise<this>;
    /**
     * Set relation data
     */
    setRelation(name: string, value: any): void;
    /**
     * Get relation data
     */
    getRelation(name: string): any;
    /**
     * Check if relation is loaded
     */
    hasRelation(name: string): boolean;
    /**
     * Get all relations
     */
    get relations(): Record<string, any>;
    /**
     * Perform create
     */
    protected performCreate(): Promise<void>;
    /**
     * Perform update
     */
    protected performUpdate(): Promise<void>;
    /**
     * Perform delete
     */
    protected performDelete(): Promise<void>;
    /**
     * Check if model is new
     */
    get isNew(): boolean;
    /**
     * Check if model is persisted
     */
    get isPersisted(): boolean;
    /**
     * Check if model is dirty
     */
    get isDirty(): boolean;
    /**
     * Get dirty attributes
     */
    get dirty(): Record<string, any>;
    /**
     * Get attributes
     */
    get attributes(): Record<string, any>;
    /**
     * Serialize to JSON
     */
    toJSON(): Record<string, any>;
    /**
     * Serialize model
     */
    serialize(): Record<string, any>;
    /**
     * Validate model
     */
    validate(): Promise<boolean>;
    /**
     * Get validation errors
     */
    get errors(): Record<string, string[]>;
}
//# sourceMappingURL=BaseModel.d.ts.map