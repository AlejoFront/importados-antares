const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Ruta de tu logo
const logoPath = path.join(__dirname, '../shared/assets/images/antares_logo.png');
const outputDir = path.join(__dirname, '../../public/images');

// Asegurar que el directorio existe
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

// Optimizar logo para diferentes tamaños
async function optimizeLogo() {
    // Versión normal para desktop
    await sharp(logoPath)
        .resize(104, 40)
        .png({ quality: 80, compressionLevel: 9 })
        .toFile(path.join(outputDir, 'antares_logo.png'));

    // Versión WebP (más moderna y liviana)
    await sharp(logoPath)
        .resize(104, 40)
        .webp({ quality: 80 })
        .toFile(path.join(outputDir, 'antares_logo.webp'));

    // Versión 2x para retina
    await sharp(logoPath)
        .resize(208, 80)
        .webp({ quality: 80 })
        .toFile(path.join(outputDir, 'antares_logo@2x.webp'));

    console.log('✅ Logo optimizado correctamente');
}

optimizeLogo().catch(console.error);