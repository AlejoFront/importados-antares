import { ImageRepository } from 'core/domain/repositories/image.repository';
import { ImageEntity } from 'core/domain/entities/image';

export class UploadImage {
    constructor(private repo: ImageRepository) { }

    async execute(file: File): Promise<ImageEntity> {
        return await this.repo.uploadImage(file);
    }
}