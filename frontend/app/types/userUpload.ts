import { StoredEntity } from './entity'
export interface FileUploadType {
    file_upload: File | null
    file_content: string | null
}

export interface UserFormType extends FileUploadType, StoredEntity {
    name: string
    dob: string
    age?: number
}
