/**
 * Entity lifecycle event timestamps.
 */
export interface Timestamps {
    readonly created_at?: string;
    readonly updated_at?: string;
}

/**
 * An entity that has been persisted and given a unique identifier.
 */
export interface StoredEntity extends Timestamps {
    readonly id: number;
}
