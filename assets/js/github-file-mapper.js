/**
 * LS DESIGN - Mapeador de Arquivos para GitHub
 * Mapeia nomes ofuscados de volta para nomes originais no site
 */

(function() {
    'use strict';
    
    // Mapeamento de nomes ofuscados (GitHub) para nomes originais (site)
    const GITHUB_TO_ORIGINAL = {
        // Pastas
        'a7f3d9e2': 'assets',
        'b8e4c1f6': 'css',
        'c9d5a2b7': 'js',
        'd1f6e3c8': 'images',
        'e2a7f4d9': 'antes-depois',
        'f3b8e5c1': 'portfolio',
        'a4c9d6f2': 'hero',
        
        // Arquivos JavaScript
        'x7y3z9w2.js': 'particles.js',
        'y8x4a1z6.js': 'before-after.js',
        'z9y5b2x7.js': 'faq.js',
        'w1z6c3y8.js': 'basic-protection.js',
        'v2w7d4z9.js': 'file-name-protection.js',
        'u3v8e5a1.js': 'advanced-image-protection.js',
        't4u9f6b2.js': 'upload-handler.js',
        's5t1g7c3.js': 'image-optimizer.js',
        'r6s2h8d4.js': 'debounce-helper.js',
        'q7r3i9e5.js': 'pwa-manager.js',
        'p8q4j1f6.js': 'performance-optimizer.js',
        
        // Arquivos CSS
        'm1n5k2g7.css': 'styles-extra.css',
        'l2m6l3h8.css': 'mobile-optimizations.css',
        'k3l7m4i9.css': 'pwa-styles.css',
        'j4k8n5j1.css': 'accessibility.css',
        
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
        'img_l3m4n5o6p7q8.png': 'chatgpt-image-26-de-ago.-de-2025-21_59_39.png',
        
        // Outros arquivos
        'ico_a7f3d9e2b8c1.svg': 'favicon.svg',
        'app_b8e4c1f6a9d2.webmanifest': 'site.webmanifest',
        'wrk_c9d5a2b7f3e8.js': 'sw.js',
        'seo_d1f6e3c8a4b9.jpg': 'og-image.jpg',
        'ico_e2a7f4d9b5c1.png': 'icon-192.png',
        'ico_f3b8e5c1d6a2.png': 'icon-512.png'
    };

    // Mapeamento reverso (original para ofuscado)
    const ORIGINAL_TO_GITHUB = {};
    Object.keys(GITHUB_TO_ORIGINAL).forEach(github => {
        const original = GITHUB_TO_ORIGINAL[github];
        ORIGINAL_TO_GITHUB[original] = github;
    });

    // Converter URL ofuscada para original
    function convertGithubUrlToOriginal(url) {
        if (typeof url !== 'string') return url;
        
        let convertedUrl = url;
        
        // Converter nomes de arquivos e pastas
        Object.keys(GITHUB_TO_ORIGINAL).forEach(githubName => {
            const originalName = GITHUB_TO_ORIGINAL[githubName];
            const regex = new RegExp(githubName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
            convertedUrl = convertedUrl.replace(regex, originalName);
        });
        
        return convertedUrl;
    }

    // Converter URL original para ofuscada (para requisições reais)
    function convertOriginalUrlToGithub(url) {
        if (typeof url !== 'string') return url;
        
        let convertedUrl = url;
        
        // Converter nomes de arquivos e pastas
        Object.keys(ORIGINAL_TO_GITHUB).forEach(originalName => {
            const githubName = ORIGINAL_TO_GITHUB[originalName];
            const regex = new RegExp(originalName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
            convertedUrl = convertedUrl.replace(regex, githubName);
        });
        
        return convertedUrl;
    }

    // Interceptar e converter requisições
    function interceptRequests() {
        // Interceptar fetch
        const originalFetch = window.fetch;
        window.fetch = function(url, options) {
            const githubUrl = convertOriginalUrlToGithub(url);
            return originalFetch.call(this, githubUrl, options);
        };
        
        // Interceptar XMLHttpRequest
        const originalOpen = XMLHttpRequest.prototype.open;
        XMLHttpRequest.prototype.open = function(method, url, async, user, password) {
            const githubUrl = convertOriginalUrlToGithub(url);
            return originalOpen.call(this, method, githubUrl, async, user, password);
        };
    }

    // Atualizar referências no HTML
    function updateHtmlReferences() {
        // Atualizar scripts
        const scripts = document.querySelectorAll('script[src]');
        scripts.forEach(script => {
            const originalSrc = script.getAttribute('src');
            const githubSrc = convertOriginalUrlToGithub(originalSrc);
            if (githubSrc !== originalSrc) {
                script.setAttribute('src', githubSrc);
                console.log(`🔄 Script: ${originalSrc} → ${githubSrc}`);
            }
        });
        
        // Atualizar links CSS
        const links = document.querySelectorAll('link[href]');
        links.forEach(link => {
            const originalHref = link.getAttribute('href');
            const githubHref = convertOriginalUrlToGithub(originalHref);
            if (githubHref !== originalHref) {
                link.setAttribute('href', githubHref);
                console.log(`🔄 CSS: ${originalHref} → ${githubHref}`);
            }
        });
        
        // Atualizar imagens
        const images = document.querySelectorAll('img[src]');
        images.forEach(img => {
            const originalSrc = img.getAttribute('src');
            const githubSrc = convertOriginalUrlToGithub(originalSrc);
            if (githubSrc !== originalSrc) {
                img.setAttribute('src', githubSrc);
                console.log(`🔄 Imagem: ${originalSrc} → ${githubSrc}`);
            }
        });
        
        // Atualizar preload links
        const preloads = document.querySelectorAll('link[rel="preload"], link[rel="prefetch"]');
        preloads.forEach(preload => {
            const originalHref = preload.getAttribute('href');
            const githubHref = convertOriginalUrlToGithub(originalHref);
            if (githubHref !== originalHref) {
                preload.setAttribute('href', githubHref);
                console.log(`🔄 Preload: ${originalHref} → ${githubHref}`);
            }
        });
    }

    // Monitorar novos elementos adicionados
    function monitorNewElements() {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'childList') {
                    mutation.addedNodes.forEach(function(node) {
                        if (node.nodeType === 1) { // Element node
                            // Verificar scripts
                            if (node.tagName === 'SCRIPT' && node.src) {
                                const githubSrc = convertOriginalUrlToGithub(node.src);
                                if (githubSrc !== node.src) {
                                    node.src = githubSrc;
                                }
                            }
                            
                            // Verificar imagens
                            if (node.tagName === 'IMG' && node.src) {
                                const githubSrc = convertOriginalUrlToGithub(node.src);
                                if (githubSrc !== node.src) {
                                    node.src = githubSrc;
                                }
                            }
                            
                            // Verificar elementos filhos
                            const childScripts = node.querySelectorAll ? node.querySelectorAll('script[src]') : [];
                            childScripts.forEach(script => {
                                const githubSrc = convertOriginalUrlToGithub(script.src);
                                if (githubSrc !== script.src) {
                                    script.src = githubSrc;
                                }
                            });
                            
                            const childImages = node.querySelectorAll ? node.querySelectorAll('img[src]') : [];
                            childImages.forEach(img => {
                                const githubSrc = convertOriginalUrlToGithub(img.src);
                                if (githubSrc !== img.src) {
                                    img.src = githubSrc;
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
    }

    // Adicionar estilos para ocultar URLs reais
    function addMappingStyles() {
        const style = document.createElement('style');
        style.textContent = `
            /* Ocultar URLs reais no DevTools */
            script[src], link[href], img[src] {
                --github-url: attr(src);
                --github-href: attr(href);
            }
            
            /* Debug info (apenas localhost) */
            ${window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' ? `
            .ls-debug-mapping {
                position: fixed;
                bottom: 10px;
                left: 10px;
                background: rgba(0,0,0,0.8);
                color: white;
                padding: 0.5rem;
                border-radius: 5px;
                font-size: 0.8rem;
                z-index: 999999;
            }
            ` : ''}
        `;
        document.head.appendChild(style);
    }

    // Gerar relatório de mapeamento
    function generateMappingReport() {
        const report = {
            totalMappings: Object.keys(GITHUB_TO_ORIGINAL).length,
            folders: Object.keys(GITHUB_TO_ORIGINAL).filter(key => !key.includes('.')).length,
            files: Object.keys(GITHUB_TO_ORIGINAL).filter(key => key.includes('.')).length,
            jsFiles: Object.keys(GITHUB_TO_ORIGINAL).filter(key => key.endsWith('.js')).length,
            cssFiles: Object.keys(GITHUB_TO_ORIGINAL).filter(key => key.endsWith('.css')).length,
            imageFiles: Object.keys(GITHUB_TO_ORIGINAL).filter(key => key.includes('img_')).length,
            timestamp: new Date().toISOString()
        };
        
        console.log('🗺️ Relatório de Mapeamento GitHub:', report);
        return report;
    }

    // Mostrar debug info (apenas localhost)
    function showDebugInfo() {
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            const debugDiv = document.createElement('div');
            debugDiv.className = 'ls-debug-mapping';
            debugDiv.innerHTML = `
                🗺️ Mapeamento Ativo<br>
                📁 ${Object.keys(GITHUB_TO_ORIGINAL).filter(k => !k.includes('.')).length} pastas<br>
                📄 ${Object.keys(GITHUB_TO_ORIGINAL).filter(k => k.includes('.')).length} arquivos
            `;
            document.body.appendChild(debugDiv);
            
            setTimeout(() => {
                if (document.body.contains(debugDiv)) {
                    debugDiv.style.opacity = '0.3';
                }
            }, 3000);
        }
    }

    // Inicializar mapeador
    function initGithubMapper() {
        console.log('🗺️ Iniciando mapeador de arquivos GitHub...');
        
        addMappingStyles();
        interceptRequests();
        
        // Atualizar referências imediatamente e após DOM ready
        updateHtmlReferences();
        
        // Aguardar um pouco e atualizar novamente para garantir
        setTimeout(() => {
            updateHtmlReferences();
            monitorNewElements();
        }, 100);
        
        showDebugInfo();
        
        // Gerar relatório após carregamento
        setTimeout(() => {
            generateMappingReport();
        }, 1000);
        
        console.log('✅ Mapeador GitHub ativo - nomes originais mantidos no site');
    }

    // Executar imediatamente - não aguardar DOM
    initGithubMapper();
    
    // Executar novamente quando DOM estiver pronto para garantir
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(updateHtmlReferences, 50);
        });
    }

    // Expor funções para debug
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        window.LS_GITHUB_MAPPER = {
            convertToOriginal: convertGithubUrlToOriginal,
            convertToGithub: convertOriginalUrlToGithub,
            mappings: GITHUB_TO_ORIGINAL,
            report: generateMappingReport
        };
    }

})();
