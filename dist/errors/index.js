/**
 * Base ORM Error
 */
export class ORMError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ORMError';
        Object.setPrototypeOf(this, ORMError.prototype);
    }
}
/**
 * Validation Error
 */
export class ValidationError extends ORMError {
    constructor(messages) {
        super(ValidationError.formatMessage(messages));
        Object.defineProperty(this, "messages", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: messages
        });
        this.name = 'ValidationError';
        Object.setPrototypeOf(this, ValidationError.prototype);
    }
    static formatMessage(messages) {
        const details = Object.entries(messages)
            .filter(([, errs]) => errs && errs.length > 0)
            .map(([field, errs]) => `${field}: ${errs.join(', ')}`);
        return details.length > 0
            ? `Validation failed - ${details.join(' | ')}`
            : 'Validation failed';
    }
}
/**
 * Model Not Found Error
 */
export class ModelNotFoundError extends ORMError {
    constructor(model, id) {
        super(`${model} with id ${id} not found`);
        this.name = 'ModelNotFoundError';
        Object.setPrototypeOf(this, ModelNotFoundError.prototype);
    }
}
/**
 * Connection Error
 */
export class ConnectionError extends ORMError {
    constructor(message) {
        super(message);
        this.name = 'ConnectionError';
        Object.setPrototypeOf(this, ConnectionError.prototype);
    }
}
/**
 * Query Error
 */
export class QueryError extends ORMError {
    constructor(message, query) {
        super(message);
        Object.defineProperty(this, "query", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: query
        });
        this.name = 'QueryError';
        Object.setPrototypeOf(this, QueryError.prototype);
    }
}
/**
 * Authentication Error
 */
export class AuthenticationError extends ORMError {
    constructor(message) {
        super(message);
        this.name = 'AuthenticationError';
        Object.setPrototypeOf(this, AuthenticationError.prototype);
    }
}
/**
 * Authentication Required Error
 * Thrown when an operation requires authentication (e.g., write operations with API Key)
 */
export class AuthenticationRequiredError extends AuthenticationError {
    constructor(message, requiredMode, canRetry = true) {
        super(message);
        Object.defineProperty(this, "requiredMode", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: requiredMode
        });
        Object.defineProperty(this, "canRetry", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: canRetry
        });
        this.name = 'AuthenticationRequiredError';
        Object.setPrototypeOf(this, AuthenticationRequiredError.prototype);
    }
}
/**
 * Schema Error
 */
export class SchemaError extends ORMError {
    constructor(message) {
        super(message);
        this.name = 'SchemaError';
        Object.setPrototypeOf(this, SchemaError.prototype);
    }
}
