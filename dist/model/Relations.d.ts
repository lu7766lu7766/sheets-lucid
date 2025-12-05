/**
 * Relations implementation
 * Handles relationships between models
 */
import type { RelationshipConfig } from '../types/ModelTypes';
/**
 * Relationship manager
 * This will be expanded in Phase 5
 */
export declare class RelationshipManager {
    private relationships;
    /**
     * Register relationship
     */
    register(name: string, config: RelationshipConfig): void;
    /**
     * Get relationship config
     */
    get(name: string): RelationshipConfig | undefined;
    /**
     * Load relationship for instance
     */
    load(instance: any, relationName: string): Promise<void>;
    /**
     * Load relationship for multiple instances
     */
    loadMany(instances: any[], relationName: string): Promise<void>;
}
//# sourceMappingURL=Relations.d.ts.map