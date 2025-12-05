/**
 * Column decorator
 */
export function column(options = {}) {
    return (target, propertyKey) => {
        const constructor = target.constructor;
        constructor.registerColumn(propertyKey, options);
    };
}
/**
 * DateTime column with auto behaviors
 */
column.dateTime = (options = {}) => {
    return column({
        type: 'dateTime',
        ...options
    });
};
/**
 * Hook decorators
 */
function createHookDecorator(hookType) {
    return () => {
        return (target, propertyKey, descriptor) => {
            // Instance methods receive the prototype; static methods receive the constructor.
            const constructor = typeof target === 'function' ? target : target.constructor;
            if (typeof constructor.registerHook === 'function') {
                constructor.registerHook(hookType, descriptor.value);
            }
            return descriptor;
        };
    };
}
export const beforeCreate = createHookDecorator('beforeCreate');
export const afterCreate = createHookDecorator('afterCreate');
export const beforeUpdate = createHookDecorator('beforeUpdate');
export const afterUpdate = createHookDecorator('afterUpdate');
export const beforeSave = createHookDecorator('beforeSave');
export const afterSave = createHookDecorator('afterSave');
export const beforeDelete = createHookDecorator('beforeDelete');
export const afterDelete = createHookDecorator('afterDelete');
export const beforeFind = createHookDecorator('beforeFind');
export const afterFind = createHookDecorator('afterFind');
/**
 * Relationship decorators
 */
export function hasMany(model, options = { foreignKey: '' }) {
    return (target, propertyKey) => {
        const constructor = target.constructor;
        constructor.registerRelation(propertyKey, {
            type: 'hasMany',
            model,
            foreignKey: options.foreignKey,
            localKey: options.localKey
        });
        // Define getter to access relation from $relations
        Object.defineProperty(target, propertyKey, {
            get() {
                return this.getRelation(propertyKey) || [];
            },
            enumerable: true,
            configurable: true
        });
    };
}
export function belongsTo(model, options = { foreignKey: '' }) {
    return (target, propertyKey) => {
        const constructor = target.constructor;
        constructor.registerRelation(propertyKey, {
            type: 'belongsTo',
            model,
            foreignKey: options.foreignKey,
            ownerKey: options.ownerKey
        });
        // Define getter to access relation from $relations
        Object.defineProperty(target, propertyKey, {
            get() {
                return this.getRelation(propertyKey) || null;
            },
            enumerable: true,
            configurable: true
        });
    };
}
export function hasOne(model, options = { foreignKey: '' }) {
    return (target, propertyKey) => {
        const constructor = target.constructor;
        constructor.registerRelation(propertyKey, {
            type: 'hasOne',
            model,
            foreignKey: options.foreignKey,
            localKey: options.localKey
        });
        // Define getter to access relation from $relations
        Object.defineProperty(target, propertyKey, {
            get() {
                return this.getRelation(propertyKey) || null;
            },
            enumerable: true,
            configurable: true
        });
    };
}
export function manyToMany(model, options) {
    return (target, propertyKey) => {
        const constructor = target.constructor;
        constructor.registerRelation(propertyKey, {
            type: 'manyToMany',
            model,
            pivotTable: options.pivotTable,
            foreignKey: options.foreignKey,
            relatedPivotKey: options.relatedKey,
            localKey: options.localKey,
            ownerKey: options.relatedLocalKey
        });
        // Define getter to access relation from $relations
        Object.defineProperty(target, propertyKey, {
            get() {
                return this.getRelation(propertyKey) || [];
            },
            enumerable: true,
            configurable: true
        });
    };
}
