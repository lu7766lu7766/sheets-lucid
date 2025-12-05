import { ModelQuery } from './ModelQuery';
import { ModelNotFoundError } from '../errors';
/**
 * Column decorator metadata storage
 */
const COLUMN_METADATA = Symbol('column_metadata');
const HOOK_METADATA = Symbol('hook_metadata');
const RELATION_METADATA = Symbol('relation_metadata');
/**
 * Base Model
 * Active Record pattern implementation
 */
export class BaseModel {
    constructor() {
        // Internal state
        Object.defineProperty(this, "$attributes", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: {}
        });
        Object.defineProperty(this, "$original", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: {}
        });
        Object.defineProperty(this, "$exists", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: false
        });
        Object.defineProperty(this, "$dirty", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: new Set()
        });
        Object.defineProperty(this, "$relations", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: {}
        });
    }
    /**
     * Get query builder for this model
     */
    static query() {
        return new ModelQuery(this);
    }
    /**
     * Find all records
     */
    static async all() {
        return this.query().get();
    }
    /**
     * Find record by ID
     */
    static async find(id) {
        const primaryKey = this.getPrimaryKey();
        return this.query().where(primaryKey, id).first();
    }
    /**
     * Find record by ID or fail
     */
    static async findOrFail(id) {
        const record = await this.find(id);
        if (!record) {
            throw new ModelNotFoundError(this.name, id);
        }
        return record;
    }
    /**
     * Find record by column value
     */
    static async findBy(column, value) {
        return this.query().where(column, value).first();
    }
    /**
     * Create new record
     */
    static async create(data) {
        const instance = new this();
        instance.fill(data);
        await instance.save();
        return instance;
    }
    /**
     * Create many records
     */
    static async createMany(records) {
        const instances = [];
        for (const data of records) {
            const instance = await this.create(data);
            instances.push(instance);
        }
        return instances;
    }
    /**
     * Get primary key column name
     */
    static getPrimaryKey() {
        const metadata = this.getColumnMetadata();
        for (const [key, meta] of Object.entries(metadata)) {
            if (meta.isPrimary) {
                return key;
            }
        }
        return 'id';
    }
    /**
     * Get column metadata
     */
    static getColumnMetadata() {
        return this[COLUMN_METADATA] || {};
    }
    /**
     * Get hook metadata
     */
    static getHookMetadata() {
        return this[HOOK_METADATA] || {};
    }
    /**
     * Get relation metadata
     */
    static getRelationMetadata() {
        return this[RELATION_METADATA] || {};
    }
    /**
     * Register relation
     */
    static registerRelation(name, config) {
        if (!this[RELATION_METADATA]) {
            this[RELATION_METADATA] = {};
        }
        ;
        this[RELATION_METADATA][name] = config;
    }
    /**
     * Register column
     */
    static registerColumn(propertyKey, options = {}) {
        if (!this[COLUMN_METADATA]) {
            this[COLUMN_METADATA] = {};
        }
        this[COLUMN_METADATA][propertyKey] = options;
    }
    /**
     * Register hook
     */
    static registerHook(hookType, handler) {
        if (!this[HOOK_METADATA]) {
            this[HOOK_METADATA] = {};
        }
        if (!this[HOOK_METADATA][hookType]) {
            this[HOOK_METADATA][hookType] = [];
        }
        this[HOOK_METADATA][hookType].push(handler);
    }
    /**
     * Run hooks
     */
    static async runHooks(hookType, instance) {
        const hooks = this.getHookMetadata()[hookType] || [];
        for (const hook of hooks) {
            await hook.call(this, instance);
        }
    }
    /**
     * Clear cache for this model
     */
    static clearCache() {
        // Will be implemented in Database integration
    }
    /**
     * Fill model with data
     */
    fill(data) {
        for (const [key, value] of Object.entries(data)) {
            this.$attributes[key] = value;
            if (!this.$exists) {
                this.$original[key] = value;
            }
            else {
                if (this.$original[key] !== value) {
                    this.$dirty.add(key);
                }
            }
        }
        return this;
    }
    /**
     * Merge data (only specified fields)
     */
    merge(data) {
        return this.fill(data);
    }
    /**
     * Save model
     */
    async save() {
        const constructor = this.constructor;
        if (this.$exists) {
            // Run before hooks
            await constructor.runHooks('beforeUpdate', this);
            await constructor.runHooks('beforeSave', this);
            // Update
            await this.performUpdate();
            // Run after hooks
            await constructor.runHooks('afterUpdate', this);
            await constructor.runHooks('afterSave', this);
        }
        else {
            // Run before hooks
            await constructor.runHooks('beforeCreate', this);
            await constructor.runHooks('beforeSave', this);
            // Create
            await this.performCreate();
            // Run after hooks
            await constructor.runHooks('afterCreate', this);
            await constructor.runHooks('afterSave', this);
        }
        this.$exists = true;
        this.$original = { ...this.$attributes };
        this.$dirty.clear();
        return this;
    }
    /**
     * Delete model
     */
    async delete() {
        const constructor = this.constructor;
        await constructor.runHooks('beforeDelete', this);
        if (constructor.softDeletes) {
            this.$attributes.deletedAt = new Date();
            await this.save();
        }
        else {
            await this.performDelete();
        }
        await constructor.runHooks('afterDelete', this);
    }
    /**
     * Force delete (ignore soft deletes)
     */
    async forceDelete() {
        await this.performDelete();
    }
    /**
     * Restore soft-deleted model
     */
    async restore() {
        if (!this.constructor.softDeletes) {
            throw new Error('Model does not use soft deletes');
        }
        this.$attributes.deletedAt = null;
        await this.save();
    }
    /**
     * Refresh model from database
     */
    async refresh() {
        const constructor = this.constructor;
        const primaryKey = constructor.getPrimaryKey();
        const id = this.$attributes[primaryKey];
        if (!id) {
            throw new Error('Cannot refresh unsaved model');
        }
        const fresh = await constructor.find(id);
        if (fresh) {
            this.$attributes = fresh.$attributes;
            this.$original = fresh.$original;
            this.$exists = fresh.$exists;
            this.$dirty.clear();
        }
        return this;
    }
    /**
     * Load relationship
     */
    async load(relation) {
        // Will be implemented in Relations
        return this;
    }
    /**
     * Set relation data
     */
    setRelation(name, value) {
        this.$relations[name] = value;
    }
    /**
     * Get relation data
     */
    getRelation(name) {
        return this.$relations[name];
    }
    /**
     * Check if relation is loaded
     */
    hasRelation(name) {
        return name in this.$relations;
    }
    /**
     * Get all relations
     */
    get relations() {
        return { ...this.$relations };
    }
    /**
     * Perform create
     */
    async performCreate() {
        // Will be implemented via Database integration
    }
    /**
     * Perform update
     */
    async performUpdate() {
        // Will be implemented via Database integration
    }
    /**
     * Perform delete
     */
    async performDelete() {
        // Will be implemented via Database integration
    }
    /**
     * Check if model is new
     */
    get isNew() {
        return !this.$exists;
    }
    /**
     * Check if model is persisted
     */
    get isPersisted() {
        return this.$exists;
    }
    /**
     * Check if model is dirty
     */
    get isDirty() {
        return this.$dirty.size > 0;
    }
    /**
     * Get dirty attributes
     */
    get dirty() {
        const result = {};
        this.$dirty.forEach(key => {
            result[key] = this.$attributes[key];
        });
        return result;
    }
    /**
     * Get attributes
     */
    get attributes() {
        return { ...this.$attributes };
    }
    /**
     * Serialize to JSON
     */
    toJSON() {
        return this.serialize();
    }
    /**
     * Serialize model
     */
    serialize() {
        const constructor = this.constructor;
        const result = {};
        // Serialize attributes
        for (const [key, value] of Object.entries(this.$attributes)) {
            if (!constructor.hidden.includes(key)) {
                result[key] = value;
            }
        }
        // Serialize loaded relations
        for (const [key, value] of Object.entries(this.$relations)) {
            if (Array.isArray(value)) {
                // For hasMany and manyToMany relations
                result[key] = value.map((item) => {
                    return typeof item?.serialize === 'function' ? item.serialize() : item;
                });
            }
            else if (value && typeof value?.serialize === 'function') {
                // For hasOne and belongsTo relations
                result[key] = value.serialize();
            }
            else {
                result[key] = value;
            }
        }
        return result;
    }
    /**
     * Validate model
     */
    async validate() {
        // Will be implemented via Database integration
        return true;
    }
    /**
     * Get validation errors
     */
    get errors() {
        return {};
    }
}
Object.defineProperty(BaseModel, "softDeletes", {
    enumerable: true,
    configurable: true,
    writable: true,
    value: false
});
Object.defineProperty(BaseModel, "hidden", {
    enumerable: true,
    configurable: true,
    writable: true,
    value: []
});
Object.defineProperty(BaseModel, "scopes", {
    enumerable: true,
    configurable: true,
    writable: true,
    value: {}
});
