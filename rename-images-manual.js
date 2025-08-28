/**
 * LS DESIGN - Renomeação Manual de Imagens
 * Script específico para renomear todas as imagens
 */

const fs = require('fs');
const path = require('path');

// Mapeamento específico de imagens
const IMAGE_MAPPING = {
    // Hero
    'pizza-com-presunto-e-ovos.png': 'img_a1b2c3d4e5f6.png',
    
    // Antes/Depois
    'FEIJOADAANTES.jpg': 'img_b2c3d4e5f6g7.jpg',
    'FEIJOADADEPOIS.png': 'img_c3d4e5f6g7h8.png',
    '1.png': 'img_d4e5f6g7h8i9.png',
    '2.png': 'img_e5f6g7h8i9j1.png',
    '3.png': 'img_f6g7h8i9j1k2.png',
    'Pizza Antes.jpeg': 'img_g7h8i9j1k2l3.jpeg',
    'pizza Depois.png': 'img_h8i9j1k2l3m4.png',
    'b537e1c6-17c2-4ad3-9402-29bbaeb9b4df.png': 'img_i9j1k2l3m4n5.png',
    
    // Portfolio
    'chatgpt-image-21-de-ago.-de-2025-23_56_46.png': 'img_j1k2l3m4n5o6.png',
    'chatgpt-image-24-de-ago.-de-2025-09_19_57.png': 'img_k2l3m4n5o6p7.png',
    'chatgpt-image-26-de-ago.-de-2025-21_59_39.png': 'img_l3m4n5o6p7q8.png'
};

// Pastas onde procurar imagens
const IMAGE_FOLDERS = [
    './assets/hero',
    './assets/antes-depois',
    './assets/portfolio'
];

function renameImagesInFolder(folderPath) {
    console.log(`\n📁 Verificando pasta: ${folderPath}`);
    
    if (!fs.existsSync(folderPath)) {
        console.log(`⚠️  Pasta não encontrada: ${folderPath}`);
        return;
    }
    
    const files = fs.readdirSync(folderPath);
    let renamedCount = 0;
    
    files.forEach(file => {
        if (IMAGE_MAPPING[file]) {
            const oldPath = path.join(folderPath, file);
            const newPath = path.join(folderPath, IMAGE_MAPPING[file]);
            
            try {
                fs.renameSync(oldPath, newPath);
                console.log(`✅ ${file} → ${IMAGE_MAPPING[file]}`);
                renamedCount++;
            } catch (error) {
                console.error(`❌ Erro ao renomear ${file}:`, error.message);
            }
        } else {
            console.log(`ℹ️  Mantido: ${file}`);
        }
    });
    
    console.log(`📊 ${renamedCount} imagens renomeadas em ${folderPath}`);
}

function main() {
    console.log('🖼️  Iniciando renomeação de imagens...\n');
    
    let totalRenamed = 0;
    
    IMAGE_FOLDERS.forEach(folder => {
        const beforeCount = fs.existsSync(folder) ? fs.readdirSync(folder).length : 0;
        renameImagesInFolder(folder);
        const afterCount = fs.existsSync(folder) ? fs.readdirSync(folder).length : 0;
        
        // Contar quantas foram renomeadas (mesmo número de arquivos, mas nomes diferentes)
        if (fs.existsSync(folder)) {
            const files = fs.readdirSync(folder);
            const renamedInFolder = files.filter(file => 
                Object.values(IMAGE_MAPPING).includes(file)
            ).length;
            totalRenamed += renamedInFolder;
        }
    });
    
    console.log(`\n✅ Renomeação concluída!`);
    console.log(`📊 Total de imagens com nomes ofuscados: ${totalRenamed}`);
    console.log(`🔐 Imagens agora protegidas no GitHub`);
    
    // Mostrar mapeamento final
    console.log(`\n📋 Mapeamento ativo:`);
    Object.entries(IMAGE_MAPPING).forEach(([original, obfuscated]) => {
        console.log(`   ${original} → ${obfuscated}`);
    });
}

if (require.main === module) {
    main();
}

module.exports = { IMAGE_MAPPING, renameImagesInFolder };
