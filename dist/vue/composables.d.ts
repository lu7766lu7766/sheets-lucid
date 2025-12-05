import { type ComputedRef } from 'vue';
import type { Database } from '../core/Database';
/**
 * Use database composable
 */
export declare function useDatabase(): Database;
/**
 * Use auth composable
 */
export declare function useAuth(): {
    isAuthenticated: ComputedRef<boolean>;
    isLoading: ComputedRef<boolean>;
    error: ComputedRef<string | null>;
    signIn: () => Promise<void>;
    signOut: () => Promise<void>;
};
//# sourceMappingURL=composables.d.ts.map