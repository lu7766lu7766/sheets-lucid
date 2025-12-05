import { BaseModel } from './BaseModel';
/**
 * Column decorator
 */
export declare function column(options?: any): PropertyDecorator;
export declare namespace column {
    var dateTime: (options?: {
        autoCreate?: boolean;
        autoUpdate?: boolean;
    }) => PropertyDecorator;
}
export declare const beforeCreate: () => MethodDecorator;
export declare const afterCreate: () => MethodDecorator;
export declare const beforeUpdate: () => MethodDecorator;
export declare const afterUpdate: () => MethodDecorator;
export declare const beforeSave: () => MethodDecorator;
export declare const afterSave: () => MethodDecorator;
export declare const beforeDelete: () => MethodDecorator;
export declare const afterDelete: () => MethodDecorator;
export declare const beforeFind: () => MethodDecorator;
export declare const afterFind: () => MethodDecorator;
/**
 * Relationship decorators
 */
export declare function hasMany(model: () => typeof BaseModel, options?: {
    foreignKey: string;
    localKey?: string;
}): PropertyDecorator;
export declare function belongsTo(model: () => typeof BaseModel, options?: {
    foreignKey: string;
    ownerKey?: string;
}): PropertyDecorator;
export declare function hasOne(model: () => typeof BaseModel, options?: {
    foreignKey: string;
    localKey?: string;
}): PropertyDecorator;
export declare function manyToMany(model: () => typeof BaseModel, options: {
    pivotTable: string;
    foreignKey: string;
    relatedKey: string;
    localKey?: string;
    relatedLocalKey?: string;
}): PropertyDecorator;
//# sourceMappingURL=decorators.d.ts.map