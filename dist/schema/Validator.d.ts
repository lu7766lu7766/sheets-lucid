import type { SchemaDefinition } from '../types/SchemaTypes';
/**
 * Validator
 * Validates data against schema
 */
export declare class Validator {
    private schema;
    constructor(schema: SchemaDefinition);
    /**
     * Validate data against schema
     */
    validate(data: any, existingRecords?: any[]): Promise<void>;
    /**
     * Validate single column
     */
    private validateColumn;
    /**
     * Validate type
     */
    private validateType;
    /**
     * Validate rule
     */
    private validateRule;
}
//# sourceMappingURL=Validator.d.ts.map