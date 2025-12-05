import { inject } from 'vue';
/**
 * Use database composable
 */
export function useDatabase() {
    const db = inject('sheetsORM');
    if (!db) {
        throw new Error('SheetsORM not installed. Please install the plugin first.');
    }
    return db;
}
/**
 * Use auth composable
 */
export function useAuth() {
    const auth = inject('sheetsAuth');
    if (!auth) {
        throw new Error('SheetsAuth not installed. Please install the plugin first.');
    }
    return auth;
}
