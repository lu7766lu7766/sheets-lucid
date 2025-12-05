import { QueryBuilder } from "../query/QueryBuilder";
/**
 * Model Query Builder
 * Extends QueryBuilder with model-specific features
 */
export class ModelQuery extends QueryBuilder {
    constructor(modelClass) {
        // We'll need to get executor from database
        // For now, pass null and it will be set later
        super(modelClass.table, null);
        Object.defineProperty(this, "modelClass", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "preloadRelations", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: []
        });
        Object.defineProperty(this, "withTrashedFlag", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: false
        });
        Object.defineProperty(this, "onlyTrashedFlag", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: false
        });
        this.modelClass = modelClass;
    }
    /**
     * Apply scope
     */
    apply(scopeName) {
        const scope = this.modelClass.scopes?.[scopeName];
        if (!scope) {
            throw new Error(`Scope "${scopeName}" not found on ${this.modelClass.name}`);
        }
        return scope(this);
    }
    /**
     * Preload relationships
     */
    preload(relation) {
        this.preloadRelations.push(relation);
        return this;
    }
    /**
     * Include soft-deleted records
     */
    withTrashed() {
        this.withTrashedFlag = true;
        return this;
    }
    /**
     * Only get soft-deleted records
     */
    onlyTrashed() {
        this.onlyTrashedFlag = true;
        return this;
    }
    /**
     * Override where to support model columns
     */
    where(column, operator, value) {
        super.where(column, operator, value);
        return this;
    }
    /**
     * Override orderBy
     */
    orderBy(column, direction = "asc") {
        super.orderBy(column, direction);
        return this;
    }
    /**
     * Get first result as model instance
     */
    async first() {
        this.applySoftDeleteConstraints();
        this.limit(1);
        // Call the base get() to avoid double hydration from the overridden get()
        const results = await super.get();
        const result = results[0];
        return result ? this.hydrate(result) : null;
    }
    /**
     * Get all results as model instances
     */
    async get() {
        this.applySoftDeleteConstraints();
        const results = await super.get();
        const instances = results.map((result) => this.hydrate(result));
        // Preload relationships
        if (this.preloadRelations.length > 0) {
            await this.eagerLoad(instances);
        }
        return instances;
    }
    /**
     * Get paginated results as model instances
     */
    async paginate(page = 1, perPage = 20) {
        this.applySoftDeleteConstraints();
        const result = await super.paginate(page, perPage);
        const instances = result.data.map((item) => this.hydrate(item));
        // Preload relationships
        if (this.preloadRelations.length > 0) {
            await this.eagerLoad(instances);
        }
        return {
            data: instances,
            meta: result.meta,
        };
    }
    /**
     * Serialize model instances to plain JSON objects
     */
    serializeInstances(instances) {
        return instances.map(instance => instance.serialize());
    }
    /**
     * Get all results as plain JSON objects
     * Automatically serializes preloaded relations
     */
    async toArray() {
        const instances = await this.get();
        return this.serializeInstances(instances);
    }
    /**
     * Get first result as plain JSON object
     * Automatically serializes preloaded relations
     */
    async firstToArray() {
        const instance = await this.first();
        return instance ? instance.serialize() : null;
    }
    /**
     * Get paginated results as plain JSON objects
     * Automatically serializes preloaded relations
     */
    async paginateToArray(page = 1, perPage = 20) {
        const result = await this.paginate(page, perPage);
        return {
            data: this.serializeInstances(result.data),
            meta: result.meta
        };
    }
    /**
     * Apply soft delete constraints
     */
    applySoftDeleteConstraints() {
        if (!this.modelClass.softDeletes) {
            return;
        }
        if (this.onlyTrashedFlag) {
            this.whereNotNull("deletedAt");
        }
        else if (!this.withTrashedFlag) {
            this.whereNull("deletedAt");
        }
    }
    /**
     * Hydrate plain object into model instance
     */
    hydrate(data) {
        const instance = new this.modelClass();
        instance.$attributes = data;
        instance.$original = { ...data };
        instance.$exists = true;
        instance.$dirty = new Set();
        return instance;
    }
    /**
     * Eager load relationships
     */
    async eagerLoad(instances) {
        for (const relation of this.preloadRelations) {
            // Load relation for all instances
            await this.loadRelation(instances, relation);
        }
    }
    /**
     * Load relation for instances
     */
    async loadRelation(instances, relation) {
        const metadata = this.modelClass.getRelationMetadata?.()[relation];
        if (!metadata) {
            return;
        }
        const RelatedModel = metadata.model();
        switch (metadata.type) {
            case 'hasMany': {
                const localKey = metadata.localKey || this.modelClass.getPrimaryKey();
                const ids = Array.from(new Set(instances.map((instance) => instance.$attributes[localKey]).filter(Boolean)));
                if (ids.length === 0)
                    return;
                const related = await RelatedModel
                    .query()
                    .whereIn(metadata.foreignKey, ids)
                    .get();
                const grouped = new Map();
                related.forEach((record) => {
                    const key = record.$attributes[metadata.foreignKey];
                    if (!grouped.has(key)) {
                        grouped.set(key, []);
                    }
                    grouped.get(key).push(record);
                });
                instances.forEach((instance) => {
                    const key = instance.$attributes[localKey];
                    const relationData = grouped.get(key) || [];
                    instance.setRelation(relation, relationData);
                });
                break;
            }
            case 'belongsTo': {
                const foreignKey = metadata.foreignKey;
                const ownerKey = metadata.ownerKey || RelatedModel.getPrimaryKey?.();
                const ids = Array.from(new Set(instances.map((instance) => instance.$attributes[foreignKey]).filter(Boolean)));
                if (ids.length === 0 || !ownerKey)
                    return;
                const related = await RelatedModel
                    .query()
                    .whereIn(ownerKey, ids)
                    .get();
                const lookup = new Map();
                related.forEach((record) => {
                    lookup.set(record.$attributes[ownerKey], record);
                });
                instances.forEach((instance) => {
                    const key = instance.$attributes[foreignKey];
                    instance.setRelation(relation, lookup.get(key) || null);
                });
                break;
            }
            case 'hasOne': {
                const localKey = metadata.localKey || this.modelClass.getPrimaryKey();
                const ids = Array.from(new Set(instances.map((instance) => instance.$attributes[localKey]).filter(Boolean)));
                if (ids.length === 0)
                    return;
                const related = await RelatedModel
                    .query()
                    .whereIn(metadata.foreignKey, ids)
                    .get();
                const lookup = new Map();
                related.forEach((record) => {
                    lookup.set(record.$attributes[metadata.foreignKey], record);
                });
                instances.forEach((instance) => {
                    const key = instance.$attributes[localKey];
                    instance.setRelation(relation, lookup.get(key) || null);
                });
                break;
            }
            case 'manyToMany': {
                const localKey = metadata.localKey || this.modelClass.getPrimaryKey();
                const relatedKey = metadata.ownerKey || RelatedModel.getPrimaryKey?.();
                const ids = Array.from(new Set(instances.map((instance) => instance.$attributes[localKey]).filter(Boolean)));
                if (ids.length === 0 || !metadata.pivotTable || !relatedKey)
                    return;
                // Step 1: Query pivot table to get relationships using QueryBuilder
                const pivotQuery = new QueryBuilder(metadata.pivotTable, this.executor);
                const pivotData = await pivotQuery
                    .whereIn(metadata.foreignKey, ids)
                    .get();
                // Step 2: Get related IDs from pivot
                const relatedIds = Array.from(new Set(pivotData
                    .map((pivot) => pivot[metadata.relatedPivotKey])
                    .filter(Boolean)));
                if (relatedIds.length === 0) {
                    instances.forEach((instance) => {
                        instance.setRelation(relation, []);
                    });
                    return;
                }
                // Step 3: Query related models
                const related = await RelatedModel
                    .query()
                    .whereIn(relatedKey, relatedIds)
                    .get();
                // Step 4: Create lookup map from pivot data
                const pivotLookup = new Map();
                pivotData.forEach((pivot) => {
                    const key = pivot[metadata.foreignKey];
                    if (!pivotLookup.has(key)) {
                        pivotLookup.set(key, []);
                    }
                    pivotLookup.get(key).push(pivot[metadata.relatedPivotKey]);
                });
                // Step 5: Create related lookup
                const relatedLookup = new Map();
                related.forEach((record) => {
                    relatedLookup.set(record.$attributes[relatedKey], record);
                });
                // Step 6: Assign relations to instances
                instances.forEach((instance) => {
                    const key = instance.$attributes[localKey];
                    const relatedIds = pivotLookup.get(key) || [];
                    const relatedRecords = relatedIds
                        .map((id) => relatedLookup.get(id))
                        .filter(Boolean);
                    instance.setRelation(relation, relatedRecords);
                });
                break;
            }
            default:
                break;
        }
    }
    /**
     * Clone query
     */
    clone() {
        const cloned = new ModelQuery(this.modelClass);
        cloned.state = { ...this.state };
        cloned.whereBuilder = Object.create(Object.getPrototypeOf(this.whereBuilder), Object.getOwnPropertyDescriptors(this.whereBuilder));
        cloned.preloadRelations = [...this.preloadRelations];
        cloned.withTrashedFlag = this.withTrashedFlag;
        cloned.onlyTrashedFlag = this.onlyTrashedFlag;
        return cloned;
    }
}
