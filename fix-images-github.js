/**
 * LS DESIGN - Correção de Imagens para GitHub
 * Script para garantir que as imagens funcionem no GitHub Pages
 */

(function() {
    'use strict';
    
    // Mapeamento completo - GitHub para Original
    const GITHUB_TO_ORIGINAL = {
        // Imagens - Hero
        'img_a1b2c3d4e5f6.png': 'pizza-com-presunto-e-ovos.png',
        
        // Imagens - Antes/Depois
        'img_b2c3d4e5f6g7.jpg': 'FEIJOADAANTES.jpg',
        'img_c3d4e5f6g7h8.png': 'FEIJOADADEPOIS.png',
        'img_d4e5f6g7h8i9.png': '1.png',
        'img_e5f6g7h8i9j1.png': '2.png',
        'img_f6g7h8i9j1k2.png': '3.png',
        'img_g7h8i9j1k2l3.jpeg': 'Pizza Antes.jpeg',
        'img_h8i9j1k2l3m4.png': 'pizza Depois.png',
        'img_i9j1k2l3m4n5.png': 'b537e1c6-17c2-4ad3-9402-29bbaeb9b4df.png',
        
        // Imagens - Portfolio
        'img_j1k2l3m4n5o6.png': 'chatgpt-image-21-de-ago.-de-2025-23_56_46.png',
        'img_k2l3m4n5o6p7.png': 'chatgpt-image-24-de-ago.-de-2025-09_19_57.png',
        'img_l3m4n5o6p7q8.png': 'chatgpt-image-26-de-ago.-de-2025-21_59_39.png'
    };

    // Mapeamento reverso - Original para GitHub
    const ORIGINAL_TO_GITHUB = {};
    Object.keys(GITHUB_TO_ORIGINAL).forEach(github => {
        const original = GITHUB_TO_ORIGINAL[github];
        ORIGINAL_TO_GITHUB[original] = github;
    });

    // Função para corrigir URLs de imagens
    function fixImageUrls() {
        console.log('🔧 Corrigindo URLs de imagens...');
        
        // Corrigir todas as imagens
        const images = document.querySelectorAll('img[src*="assets/"]');
        let fixedCount = 0;
        
        images.forEach(img => {
            const originalSrc = img.getAttribute('src');
            
            // Extrair nome do arquivo
            const fileName = originalSrc.split('/').pop();
            
            // Verificar se já está com nome ofuscado
            if (Object.keys(GITHUB_TO_ORIGINAL).includes(fileName)) {
                console.log(`ℹ️  Imagem já ofuscada: ${fileName}`);
                return;
            }
            
            // Se existe mapeamento, usar nome ofuscado
            if (ORIGINAL_TO_GITHUB[fileName]) {
                const newSrc = originalSrc.replace(fileName, ORIGINAL_TO_GITHUB[fileName]);
                img.setAttribute('src', newSrc);
                console.log(`✅ Imagem corrigida: ${fileName} → ${ORIGINAL_TO_GITHUB[fileName]}`);
                fixedCount++;
            } else {
                console.log(`⚠️  Sem mapeamento para: ${fileName}`);
            }
        });
        
        // Corrigir preloads
        const preloads = document.querySelectorAll('link[rel="preload"][href*="assets/"]');
        preloads.forEach(link => {
            const originalHref = link.getAttribute('href');
            const fileName = originalHref.split('/').pop();
            
            if (ORIGINAL_TO_GITHUB[fileName]) {
                const newHref = originalHref.replace(fileName, ORIGINAL_TO_GITHUB[fileName]);
                link.setAttribute('href', newHref);
                console.log(`✅ Preload corrigido: ${fileName} → ${ORIGINAL_TO_GITHUB[fileName]}`);
                fixedCount++;
            }
        });
        
        console.log(`🎯 ${fixedCount} referências de imagem corrigidas`);
        return fixedCount;
    }

    // Interceptar requisições de imagem
    function interceptImageRequests() {
        // Interceptar fetch para imagens
        const originalFetch = window.fetch;
        window.fetch = function(url, options) {
            if (typeof url === 'string' && url.includes('assets/')) {
                const fileName = url.split('/').pop();
                if (ORIGINAL_TO_GITHUB[fileName]) {
                    const newUrl = url.replace(fileName, ORIGINAL_TO_GITHUB[fileName]);
                    console.log(`🔄 Fetch interceptado: ${fileName} → ${ORIGINAL_TO_GITHUB[fileName]}`);
                    return originalFetch.call(this, newUrl, options);
                }
            }
            return originalFetch.call(this, url, options);
        };
        
        console.log('🛡️ Interceptação de requisições ativa');
    }

    // Monitorar novas imagens
    function monitorNewImages() {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'childList') {
                    mutation.addedNodes.forEach(function(node) {
                        if (node.nodeType === 1) {
                            // Verificar se é uma imagem
                            if (node.tagName === 'IMG' && node.src && node.src.includes('assets/')) {
                                const fileName = node.src.split('/').pop();
                                if (ORIGINAL_TO_GITHUB[fileName]) {
                                    const newSrc = node.src.replace(fileName, ORIGINAL_TO_GITHUB[fileName]);
                                    node.src = newSrc;
                                    console.log(`🆕 Nova imagem corrigida: ${fileName}`);
                                }
                            }
                            
                            // Verificar imagens filhas
                            const childImages = node.querySelectorAll ? node.querySelectorAll('img[src*="assets/"]') : [];
                            childImages.forEach(img => {
                                const fileName = img.src.split('/').pop();
                                if (ORIGINAL_TO_GITHUB[fileName]) {
                                    const newSrc = img.src.replace(fileName, ORIGINAL_TO_GITHUB[fileName]);
                                    img.src = newSrc;
                                    console.log(`🔄 Imagem filha corrigida: ${fileName}`);
                                }
                            });
                        }
                    });
                }
            });
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
        
        console.log('👁️ Monitoramento de novas imagens ativo');
    }

    // Função principal
    function initImageFix() {
        console.log('🖼️ Iniciando correção de imagens para GitHub...');
        
        // Corrigir imediatamente
        fixImageUrls();
        
        // Interceptar requisições
        interceptImageRequests();
        
        // Monitorar novas imagens
        monitorNewImages();
        
        // Corrigir novamente após um tempo para garantir
        setTimeout(() => {
            const additionalFixes = fixImageUrls();
            if (additionalFixes > 0) {
                console.log(`🔧 ${additionalFixes} correções adicionais aplicadas`);
            }
        }, 500);
        
        console.log('✅ Sistema de correção de imagens ativo');
        
        // Debug info
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            console.log('📊 Mapeamentos disponíveis:', Object.keys(ORIGINAL_TO_GITHUB).length);
            window.LS_IMAGE_FIX = {
                mappings: ORIGINAL_TO_GITHUB,
                fix: fixImageUrls
            };
        }
    }

    // Executar imediatamente
    initImageFix();
    
    // Executar novamente quando DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(fixImageUrls, 100);
        });
    }

})();
