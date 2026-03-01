import { ImageEntity } from 'core/domain/entities';

export interface ImageRepository {
    uploadImage(file: File): Promise<ImageEntity>;
}