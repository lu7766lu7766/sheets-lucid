import { type Plugin } from 'vue';
import type { AuthManager } from './AuthManager';
import { AuthMode } from './AuthStrategy';
/**
 * Auth state for Vue
 */
export interface AuthState {
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
    currentMode: AuthMode | null;
    canWrite: boolean;
}
/**
 * Create auth composable
 */
export declare function createAuthComposable(authManager: AuthManager): {
    isAuthenticated: import("vue").ComputedRef<boolean>;
    isLoading: import("vue").ComputedRef<boolean>;
    error: import("vue").ComputedRef<string | null>;
    currentMode: import("vue").ComputedRef<AuthMode | null>;
    canWrite: import("vue").ComputedRef<boolean>;
    signIn: () => Promise<void>;
    signOut: () => Promise<void>;
    handleAuthRequired: <T>(operation: () => Promise<T>) => Promise<T>;
};
/**
 * Auth plugin for Vue
 */
export declare function createAuthPlugin(authManager: AuthManager): Plugin;
//# sourceMappingURL=AuthPlugin.d.ts.map