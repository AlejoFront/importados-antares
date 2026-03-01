import Parse from 'parse';
import { ImageEntity } from 'core/domain/entities/image';
import { ImageRepository } from 'core/domain/repositories/image.repository';
Parse.initialize('u6cS2xX83vxLZXMJuhyPRYTmIufqbMY8mcSnn22G', 'QowfviBkOILB5wmxi59eh7J0Shm1qmneO0PPhAJ6');
Parse.serverURL = 'https://parseapi.back4app.com/';

export class ImageBack4AppDatasource implements ImageRepository {
    async uploadImage(file: File): Promise<ImageEntity> {
        try {
            const parseFile = new Parse.File(file.name, file);
            const savedFile = await parseFile.save();
            const Image = Parse.Object.extend("Image");
            const imageObj = new Image();
            imageObj.set("file", savedFile);
            await imageObj.save();

            if (!savedFile) {
                throw new Error("No se pudo guardar el archivo en Back4App");
            }
            return {
                name: savedFile.name() ?? file.name,
                url: savedFile.url() || '',
            };
        } catch (err) {
            console.error("Error al subir la imagen a Back4App:", err);
            throw err;
        }
    }
}