/**
 * LS DESIGN - Proteção Avançada de Imagens
 * Sistema avançado de proteção contra download e cópia de imagens
 */

(function() {
    'use strict';
    
    // Configurações de proteção de imagem
    const IMAGE_PROTECTION = {
        // Overlay de proteção
        enableOverlay: true,
        overlayOpacity: 0.01,
        
        // Marca d'água
        enableWatermark: true,
        watermarkText: 'LS DESIGN',
        watermarkOpacity: 0.02,
        
        // Proteção contra print screen
        enablePrintProtection: true,
        
        // Substituição de imagens em DevTools
        enableImageReplacement: true,
        
        // Mensagens
        messages: {
            imageProtected: '🖼️ Imagem protegida!',
            downloadBlocked: '📥 Download bloqueado!',
            printBlocked: '🖨️ Print screen bloqueado!'
        }
    };

    // Criar overlay de proteção invisível
    function createProtectionOverlay(img) {
        const overlay = document.createElement('div');
        overlay.className = 'ls-image-overlay';
        overlay.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255,255,255,${IMAGE_PROTECTION.overlayOpacity});
            z-index: 999;
            pointer-events: auto;
            user-select: none;
            -webkit-user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
        `;
        
        // Eventos de proteção no overlay
        overlay.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            e.stopPropagation();
            showImageMessage(IMAGE_PROTECTION.messages.imageProtected);
            return false;
        });
        
        overlay.addEventListener('dragstart', function(e) {
            e.preventDefault();
            e.stopPropagation();
            showImageMessage(IMAGE_PROTECTION.messages.downloadBlocked);
            return false;
        });
        
        overlay.addEventListener('selectstart', function(e) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        });
        
        return overlay;
    }

    // Criar marca d'água invisível
    function createWatermark(img) {
        const watermark = document.createElement('div');
        watermark.className = 'ls-image-watermark';
        watermark.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(-45deg);
            color: rgba(0,0,0,${IMAGE_PROTECTION.watermarkOpacity});
            font-family: Arial, sans-serif;
            font-size: 24px;
            font-weight: bold;
            z-index: 998;
            pointer-events: none;
            user-select: none;
            white-space: nowrap;
            text-shadow: 1px 1px 1px rgba(255,255,255,${IMAGE_PROTECTION.watermarkOpacity});
        `;
        watermark.textContent = IMAGE_PROTECTION.watermarkText;
        
        return watermark;
    }

    // Aplicar proteção completa em uma imagem
    function applyFullImageProtection(img) {
        // Verificar se já está protegida
        if (img.hasAttribute('data-ls-protected')) {
            return;
        }
        
        // Marcar como protegida
        img.setAttribute('data-ls-protected', 'true');
        
        // Garantir que o container seja relativo
        const container = img.parentElement;
        if (container) {
            const position = getComputedStyle(container).position;
            if (position === 'static') {
                container.style.position = 'relative';
            }
            
            // Adicionar classe de proteção ao container
            container.classList.add('ls-protected-image-container');
            
            // Criar e adicionar overlay
            if (IMAGE_PROTECTION.enableOverlay) {
                const overlay = createProtectionOverlay(img);
                container.appendChild(overlay);
            }
            
            // Criar e adicionar marca d'água
            if (IMAGE_PROTECTION.enableWatermark) {
                const watermark = createWatermark(img);
                container.appendChild(watermark);
            }
        }
        
        // Aplicar atributos de proteção diretamente na imagem
        img.setAttribute('oncontextmenu', 'return false');
        img.setAttribute('ondragstart', 'return false');
        img.setAttribute('onselectstart', 'return false');
        img.setAttribute('onmousedown', 'return false');
        img.setAttribute('draggable', 'false');
        
        // Adicionar event listeners
        img.addEventListener('contextmenu', preventAction);
        img.addEventListener('dragstart', preventAction);
        img.addEventListener('selectstart', preventAction);
        img.addEventListener('mousedown', preventAction);
        
        // Proteção contra print screen
        if (IMAGE_PROTECTION.enablePrintProtection) {
            img.addEventListener('keydown', function(e) {
                if (e.key === 'PrintScreen' || (e.ctrlKey && e.key === 'p')) {
                    e.preventDefault();
                    showImageMessage(IMAGE_PROTECTION.messages.printBlocked);
                    return false;
                }
            });
        }
        
        // Substituir src em DevTools (ofuscação)
        if (IMAGE_PROTECTION.enableImageReplacement) {
            const originalSrc = img.src;
            const obfuscatedSrc = generateObfuscatedImageSrc(originalSrc);
            
            // Criar propriedade personalizada
            Object.defineProperty(img, '_originalSrc', {
                value: originalSrc,
                writable: false,
                enumerable: false
            });
            
            // Interceptar acesso ao src
            Object.defineProperty(img, 'src', {
                get: function() {
                    return obfuscatedSrc;
                },
                set: function(value) {
                    // Permitir apenas mudanças internas
                    if (value !== obfuscatedSrc) {
                        console.warn('🚫 Tentativa de modificação de imagem bloqueada');
                    }
                }
            });
        }
    }

    // Prevenir ações
    function preventAction(e) {
        e.preventDefault();
        e.stopPropagation();
        showImageMessage(IMAGE_PROTECTION.messages.imageProtected);
        return false;
    }

    // Gerar src ofuscado
    function generateObfuscatedImageSrc(originalSrc) {
        const fileName = originalSrc.substring(originalSrc.lastIndexOf('/') + 1);
        const extension = fileName.substring(fileName.lastIndexOf('.'));
        const hash = btoa(fileName + Date.now()).substring(0, 12);
        return originalSrc.replace(fileName, `protected_${hash}${extension}`);
    }

    // Mostrar mensagem de proteção
    function showImageMessage(message) {
        // Remover mensagem anterior
        const existing = document.getElementById('ls-image-message');
        if (existing) {
            existing.remove();
        }
        
        const notification = document.createElement('div');
        notification.id = 'ls-image-message';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            font-family: 'Inter', sans-serif;
            font-weight: 600;
            z-index: 999999;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            animation: slideInRight 0.3s ease-out;
        `;
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (document.body.contains(notification)) {
                notification.style.animation = 'slideOutRight 0.3s ease-in';
                setTimeout(() => {
                    if (document.body.contains(notification)) {
                        document.body.removeChild(notification);
                    }
                }, 300);
            }
        }, 2000);
    }

    // Adicionar estilos de proteção
    function addImageProtectionStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
            
            /* Proteção avançada de imagens */
            .ls-protected-image-container {
                position: relative !important;
                overflow: hidden;
            }
            
            .ls-protected-image-container img {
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
            
            .ls-image-overlay {
                cursor: not-allowed !important;
            }
            
            .ls-image-watermark {
                font-family: Arial, sans-serif !important;
                letter-spacing: 2px;
                text-transform: uppercase;
            }
            
            /* Proteção contra screenshot */
            @media print {
                .ls-protected-image-container img {
                    visibility: hidden !important;
                }
                .ls-protected-image-container::after {
                    content: "Imagem Protegida - LS DESIGN";
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    font-size: 18px;
                    color: #666;
                }
            }
            
            /* Ocultar em modo desenvolvedor */
            .ls-protected-image-container[data-devtools-open="true"] img {
                filter: blur(10px) !important;
                opacity: 0.3 !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Proteger todas as imagens existentes
    function protectAllImages() {
        const images = document.querySelectorAll('img');
        images.forEach(applyFullImageProtection);
        
        console.log(`🛡️ ${images.length} imagens protegidas`);
    }

    // Monitorar novas imagens
    function monitorNewImages() {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'childList') {
                    mutation.addedNodes.forEach(function(node) {
                        if (node.nodeType === 1) {
                            if (node.tagName === 'IMG') {
                                applyFullImageProtection(node);
                            }
                            
                            const images = node.querySelectorAll ? node.querySelectorAll('img') : [];
                            images.forEach(applyFullImageProtection);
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

    // Detectar DevTools e aplicar proteção extra
    function detectDevTools() {
        let devtools = false;
        
        const detectDevToolsOpen = () => {
            const threshold = 160;
            if (window.outerHeight - window.innerHeight > threshold || 
                window.outerWidth - window.innerWidth > threshold) {
                if (!devtools) {
                    devtools = true;
                    // Aplicar blur nas imagens quando DevTools estiver aberto
                    const containers = document.querySelectorAll('.ls-protected-image-container');
                    containers.forEach(container => {
                        container.setAttribute('data-devtools-open', 'true');
                    });
                }
            } else {
                if (devtools) {
                    devtools = false;
                    const containers = document.querySelectorAll('.ls-protected-image-container');
                    containers.forEach(container => {
                        container.removeAttribute('data-devtools-open');
                    });
                }
            }
        };
        
        setInterval(detectDevToolsOpen, 1000);
    }

    // Inicializar proteção avançada de imagens
    function initAdvancedImageProtection() {
        console.log('🖼️ Iniciando proteção avançada de imagens...');
        
        addImageProtectionStyles();
        protectAllImages();
        monitorNewImages();
        detectDevTools();
        
        console.log('✅ Proteção avançada de imagens ativada - LS DESIGN');
    }

    // Executar quando DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAdvancedImageProtection);
    } else {
        initAdvancedImageProtection();
    }

})();
