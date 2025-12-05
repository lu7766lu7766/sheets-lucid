/**
 * Google Sheets ORM
 * Main export file
 */
import type { App } from 'vue';
import type { SheetsORMConfig } from './types';
import { Database } from './core/Database';
import { defineConfig } from './core/Config';
export { Database } from './core/Database';
export { defineConfig } from './core/Config';
export { QueryBuilder } from './query/QueryBuilder';
export { BaseModel } from './model/BaseModel';
export { ModelQuery } from './model/ModelQuery';
export { column, beforeCreate, afterCreate, beforeUpdate, afterUpdate, beforeSave, afterSave, beforeDelete, afterDelete, beforeFind, afterFind, hasMany, belongsTo, hasOne, manyToMany } from './model/decorators';
export { Schema } from './schema/Column';
export { Validator } from './schema/Validator';
export type { SheetsORMConfig, SchemaDefinition, ColumnDefinition, QueryState, PaginatedResult, HasMany, BelongsTo, HasOne, ManyToMany, Serialized } from './types';
export { ORMError, ValidationError, ModelNotFoundError, ConnectionError, QueryError, AuthenticationError, AuthenticationRequiredError, SchemaError } from './errors';
export { AuthManager } from './auth/AuthManager';
export { AuthMode } from './auth/AuthStrategy';
/**
 * Create Sheets ORM instance
 */
export declare function createSheetsORM(config: SheetsORMConfig): {
    install(app: App): void;
    db: Database;
};
/**
 * Vue composables
 */
export { useDatabase } from './vue/composables';
export { useAuth } from './vue/composables';
export { defineConfig as default };
//# sourceMappingURL=index.d.ts.map