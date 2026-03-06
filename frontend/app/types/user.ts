import { StoredEntity } from './entity'
export interface User extends StoredEntity {
    name: string
    email: string
    created_at?: string
}
