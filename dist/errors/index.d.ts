/**
 * Base ORM Error
 */
export declare class ORMError extends Error {
    constructor(message: string);
}
/**
 * Validation Error
 */
export declare class ValidationError extends ORMError {
    messages: Record<string, string[]>;
    constructor(messages: Record<string, string[]>);
    private static formatMessage;
}
/**
 * Model Not Found Error
 */
export declare class ModelNotFoundError extends ORMError {
    constructor(model: string, id: any);
}
/**
 * Connection Error
 */
export declare class ConnectionError extends ORMError {
    constructor(message: string);
}
/**
 * Query Error
 */
export declare class QueryError extends ORMError {
    query?: any | undefined;
    constructor(message: string, query?: any | undefined);
}
/**
 * Authentication Error
 */
export declare class AuthenticationError extends ORMError {
    constructor(message: string);
}
/**
 * Authentication Required Error
 * Thrown when an operation requires authentication (e.g., write operations with API Key)
 */
export declare class AuthenticationRequiredError extends AuthenticationError {
    requiredMode: string;
    canRetry: boolean;
    constructor(message: string, requiredMode: string, canRetry?: boolean);
}
/**
 * Schema Error
 */
export declare class SchemaError extends ORMError {
    constructor(message: string);
}
//# sourceMappingURL=index.d.ts.map