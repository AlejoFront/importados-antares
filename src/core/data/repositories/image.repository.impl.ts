import { ImageEntity } from 'core/domain/entities';
import { ImageRepository } from 'core/domain/repositories/image.repository';
import { ImageBack4AppDatasource } from 'core/data/datasources/remote/image.back4app.datasource';


export class ImageRepositoryImpl implements ImageRepository {

    constructor(
        private remote: ImageBack4AppDatasource,
    ) { }

    async uploadImage(file: File): Promise<ImageEntity> {
        return await this.remote.uploadImage(file);
    }

}