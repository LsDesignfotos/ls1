/**
 * LS DESIGN - Proteção de Nomes de Arquivos
 * Sistema de ofuscação e proteção de nomes de arquivos e imagens
 */

(function() {
    'use strict';
    
    // Configurações de proteção
    const FILE_PROTECTION = {
        // Mapeamento de arquivos originais para nomes ofuscados
        fileMap: {
            // JavaScript files
            'particles.js': 'a7f3d9e2.js',
            'before-after.js': 'b8e4c1f6.js',
            'faq.js': 'c9d5a2b7.js',
            'basic-protection.js': 'd1f6e3c8.js',
            'upload-handler.js': 'e2a7f4d9.js',
            'image-optimizer.js': 'f3b8e5c1.js',
            'debounce-helper.js': 'a4c9d6f2.js',
            
            // CSS files
            'styles-extra.css': 'x7y3z9w2.css',
            'mobile-optimizations.css': 'y8x4a1z6.css',
            'pwa-styles.css': 'z9y5b2x7.css',
            'accessibility.css': 'w1z6c3y8.css',
            
            // Image files - Portfolio
            'pizza-com-presunto-e-ovos.png': 'img_a7f3d9e2b8c1.png',
            'FEIJOADAANTES.jpg': 'img_b8e4c1f6a9d2.jpg',
            'FEIJOADADEPOIS.png': 'img_c9d5a2b7f3e8.png',
            '1.png': 'img_d1f6e3c8a4b9.png',
            '2.png': 'img_e2a7f4d9b5c1.png',
            '3.png': 'img_f3b8e5c1d6a2.png',
            
            // Other assets
            'favicon.svg': 'icon_a7f3d9e2.svg',
            'site.webmanifest': 'app_b8e4c1f6.webmanifest',
            'sw.js': 'worker_c9d5a2b7.js'
        },
        
        // Extensões protegidas
        protectedExtensions: ['.js', '.css', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.webmanifest'],
        
        // Diretórios protegidos
        protectedDirs: ['assets', 'js', 'css', 'images', 'antes-depois', 'portfolio', 'hero']
    };

    // Gerar nome ofuscado aleatório
    function generateObfuscatedName(originalName) {
        const extension = originalName.substring(originalName.lastIndexOf('.'));
        const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';
        
        // Gerar 12 caracteres aleatórios
        for (let i = 0; i < 12; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        
        return result + extension;
    }

    // Interceptar requisições de arquivos
    function interceptFileRequests() {
        // Interceptar fetch requests
        const originalFetch = window.fetch;
        window.fetch = function(url, options) {
            const protectedUrl = protectFileUrl(url);
            return originalFetch.call(this, protectedUrl, options);
        };
        
        // Interceptar XMLHttpRequest
        const originalOpen = XMLHttpRequest.prototype.open;
        XMLHttpRequest.prototype.open = function(method, url, async, user, password) {
            const protectedUrl = protectFileUrl(url);
            return originalOpen.call(this, method, protectedUrl, async, user, password);
        };
    }

    // Proteger URL de arquivo
    function protectFileUrl(url) {
        if (typeof url !== 'string') return url;
        
        // Verificar se é um arquivo protegido
        for (const [original, obfuscated] of Object.entries(FILE_PROTECTION.fileMap)) {
            if (url.includes(original)) {
                return url.replace(original, obfuscated);
            }
        }
        
        return url;
    }

    // Proteger imagens existentes
    function protectExistingImages() {
        const images = document.querySelectorAll('img');
        
        images.forEach(img => {
            const originalSrc = img.src;
            const fileName = originalSrc.substring(originalSrc.lastIndexOf('/') + 1);
            
            // Verificar se tem mapeamento
            if (FILE_PROTECTION.fileMap[fileName]) {
                const newSrc = originalSrc.replace(fileName, FILE_PROTECTION.fileMap[fileName]);
                img.src = newSrc;
            }
            
            // Adicionar proteções extras na imagem
            addImageProtection(img);
        });
    }

    // Adicionar proteção extra em imagem
    function addImageProtection(img) {
        // Adicionar overlay invisível
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: transparent;
            z-index: 10;
            pointer-events: auto;
        `;
        
        // Verificar se a imagem tem parent relativo
        const parent = img.parentElement;
        if (parent && getComputedStyle(parent).position !== 'relative') {
            parent.style.position = 'relative';
        }
        
        // Adicionar overlay
        if (parent) {
            parent.appendChild(overlay);
        }
        
        // Adicionar marca d'água invisível
        const watermark = document.createElement('div');
        watermark.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            color: rgba(255,255,255,0.01);
            font-size: 1px;
            z-index: 5;
            pointer-events: none;
            user-select: none;
        `;
        watermark.textContent = 'LS DESIGN PROTECTED';
        
        if (parent) {
            parent.appendChild(watermark);
        }
        
        // Adicionar atributos de proteção
        img.setAttribute('oncontextmenu', 'return false');
        img.setAttribute('ondragstart', 'return false');
        img.setAttribute('onselectstart', 'return false');
        img.style.userSelect = 'none';
        img.style.webkitUserSelect = 'none';
        img.style.mozUserSelect = 'none';
        img.style.msUserSelect = 'none';
        img.style.webkitUserDrag = 'none';
        img.style.userDrag = 'none';
    }

    // Proteger links de arquivos
    function protectFileLinks() {
        const links = document.querySelectorAll('a[href]');
        
        links.forEach(link => {
            const href = link.getAttribute('href');
            if (href) {
                const fileName = href.substring(href.lastIndexOf('/') + 1);
                
                // Verificar se tem mapeamento
                if (FILE_PROTECTION.fileMap[fileName]) {
                    const newHref = href.replace(fileName, FILE_PROTECTION.fileMap[fileName]);
                    link.setAttribute('href', newHref);
                }
            }
        });
    }

    // Proteger scripts e links CSS
    function protectAssetReferences() {
        // Proteger scripts
        const scripts = document.querySelectorAll('script[src]');
        scripts.forEach(script => {
            const src = script.getAttribute('src');
            if (src) {
                const fileName = src.substring(src.lastIndexOf('/') + 1);
                if (FILE_PROTECTION.fileMap[fileName]) {
                    const newSrc = src.replace(fileName, FILE_PROTECTION.fileMap[fileName]);
                    script.setAttribute('src', newSrc);
                }
            }
        });
        
        // Proteger CSS
        const links = document.querySelectorAll('link[href]');
        links.forEach(link => {
            const href = link.getAttribute('href');
            if (href && (href.includes('.css') || href.includes('.webmanifest'))) {
                const fileName = href.substring(href.lastIndexOf('/') + 1);
                if (FILE_PROTECTION.fileMap[fileName]) {
                    const newHref = href.replace(fileName, FILE_PROTECTION.fileMap[fileName]);
                    link.setAttribute('href', newHref);
                }
            }
        });
    }

    // Adicionar proteção CSS
    function addProtectionStyles() {
        const style = document.createElement('style');
        style.textContent = `
            /* Proteção adicional de imagens */
            img {
                -webkit-touch-callout: none !important;
                -webkit-user-select: none !important;
                -khtml-user-select: none !important;
                -moz-user-select: none !important;
                -ms-user-select: none !important;
                user-select: none !important;
                -webkit-user-drag: none !important;
                -khtml-user-drag: none !important;
                -moz-user-drag: none !important;
                -o-user-drag: none !important;
                user-drag: none !important;
                pointer-events: none !important;
            }
            
            /* Permitir clique em imagens que são links */
            a img {
                pointer-events: auto !important;
            }
            
            /* Proteção de background images */
            [style*="background-image"] {
                -webkit-user-select: none !important;
                -moz-user-select: none !important;
                -ms-user-select: none !important;
                user-select: none !important;
            }
            
            /* Ocultar nomes de arquivos no DevTools */
            script[src], link[href], img[src] {
                --original-src: attr(src);
                --original-href: attr(href);
            }
        `;
        document.head.appendChild(style);
    }

    // Monitorar novas imagens adicionadas
    function monitorNewImages() {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'childList') {
                    mutation.addedNodes.forEach(function(node) {
                        if (node.nodeType === 1) { // Element node
                            // Verificar se é uma imagem
                            if (node.tagName === 'IMG') {
                                addImageProtection(node);
                            }
                            
                            // Verificar imagens filhas
                            const images = node.querySelectorAll ? node.querySelectorAll('img') : [];
                            images.forEach(addImageProtection);
                        }
                    });
                }
            });
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    // Gerar relatório de arquivos protegidos
    function generateProtectionReport() {
        const report = {
            protectedFiles: Object.keys(FILE_PROTECTION.fileMap).length,
            protectedImages: document.querySelectorAll('img').length,
            protectedScripts: document.querySelectorAll('script[src]').length,
            protectedStyles: document.querySelectorAll('link[rel="stylesheet"]').length,
            timestamp: new Date().toISOString()
        };
        
        console.log('🛡️ Relatório de Proteção de Arquivos:', report);
        return report;
    }

    // Inicializar proteção de arquivos
    function initFileProtection() {
        console.log('🔒 Iniciando proteção de nomes de arquivos...');
        
        // Aplicar proteções
        addProtectionStyles();
        interceptFileRequests();
        protectAssetReferences();
        protectExistingImages();
        protectFileLinks();
        monitorNewImages();
        
        // Gerar relatório
        setTimeout(() => {
            generateProtectionReport();
        }, 1000);
        
        console.log('✅ Proteção de arquivos ativada - LS DESIGN');
    }

    // Executar quando DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initFileProtection);
    } else {
        initFileProtection();
    }

    // Expor funções para debug (apenas localhost)
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        window.LS_FILE_PROTECTION = {
            report: generateProtectionReport,
            fileMap: FILE_PROTECTION.fileMap
        };
    }

})();
