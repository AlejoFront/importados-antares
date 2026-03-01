
const url = 'https://artificialbyte.cloud';


export const saveImage = async (data: any[]) => {
    const formData = new FormData();
    data.forEach((file: any) => {
        formData.append('files[]', file);
    });
    const response = await fetch(`${url}/upload_v2.php`, {
        method: 'POST',
        body: formData
    });
    const dataImg = await response.json();
    return dataImg.files;
}

export const saveImages = async (data: any[]) => {
    const formData = new FormData();
    data.forEach((file: any) => {
        formData.append('files[]', file);
    });
    const response = await fetch(`${url}/upload_v2.php`, {
        method: 'POST',
        body: formData
    });
    const dataImg = await response.json();
    return dataImg.files;
}

export const updateImageOrImages = async (data: any) => {
    const [principal, secundary, gallery] = await Promise.all<any>([
        saveImage([data.principal]),
        saveImage([data.secundary]),
        saveImages(data.gallery),
    ]);
    return {
        principal: principal[0]?.url ?? null,
        secundary: secundary[0]?.url ?? null,
        gallery: gallery?.map((file: any) => file.url) ?? [],
    }
}