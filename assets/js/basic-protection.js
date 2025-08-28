/**
 * LS DESIGN - Proteção Básica Simplificada
 * Apenas proteção contra cópia de código e download de arquivos/imagens
 */

(function() {
    'use strict';
    
    // Configurações simples
    const CONFIG = {
        messages: {
            copy: '📋 Cópia não permitida!',
            rightclick: '🖱️ Clique direito desabilitado!',
            download: '📥 Download não permitido!',
            devtools: '⚠️ Ferramentas de desenvolvedor bloqueadas!'
        }
    };

    // Proteção contra cópia de texto
    function protectCopy() {
        // Desabilitar seleção de texto
        document.addEventListener('selectstart', function(e) {
            e.preventDefault();
            showMessage(CONFIG.messages.copy);
            return false;
        });
        
        // Desabilitar arrastar
        document.addEventListener('dragstart', function(e) {
            e.preventDefault();
            return false;
        });
        
        // Bloquear Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+S, Ctrl+U
        document.addEventListener('keydown', function(e) {
            if (e.ctrlKey && (e.keyCode === 65 || e.keyCode === 67 || e.keyCode === 86 || e.keyCode === 83 || e.keyCode === 85)) {
                e.preventDefault();
                e.stopPropagation();
                showMessage(CONFIG.messages.copy);
                return false;
            }
            
            // Bloquear F12
            if (e.keyCode === 123) {
                e.preventDefault();
                showMessage(CONFIG.messages.devtools);
                return false;
            }
        });
    }

    // Proteção contra clique direito
    function protectRightClick() {
        document.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            showMessage(CONFIG.messages.rightclick);
            return false;
        });
    }

    // Proteção de imagens
    function protectImages() {
        // Aplicar proteção a todas as imagens existentes
        function applyImageProtection() {
            const images = document.querySelectorAll('img');
            images.forEach(img => {
                // Desabilitar arrastar imagem
                img.addEventListener('dragstart', function(e) {
                    e.preventDefault();
                    showMessage(CONFIG.messages.download);
                    return false;
                });
                
                // Adicionar atributos de proteção
                img.setAttribute('oncontextmenu', 'return false');
                img.setAttribute('draggable', 'false');
                img.style.userSelect = 'none';
                img.style.webkitUserSelect = 'none';
                img.style.mozUserSelect = 'none';
                img.style.msUserSelect = 'none';
            });
        }
        
        // Aplicar agora e quando novas imagens forem adicionadas
        applyImageProtection();
        
        // Observer para novas imagens
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'childList') {
                    applyImageProtection();
                }
            });
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    // Proteção contra download de arquivos
    function protectFiles() {
        // Bloquear links de download direto
        document.addEventListener('click', function(e) {
            const target = e.target.closest('a');
            if (target && target.href) {
                const href = target.getAttribute('href');
                // Verificar se é um arquivo local (não http/https/mailto/tel)
                if (href && !href.startsWith('http') && !href.startsWith('mailto') && !href.startsWith('tel') && !href.startsWith('#')) {
                    // Se contém extensão de arquivo
                    if (href.includes('.')) {
                        e.preventDefault();
                        showMessage(CONFIG.messages.download);
                        return false;
                    }
                }
            }
        });
    }

    // Mostrar mensagem de proteção
    function showMessage(message) {
        // Remover mensagem anterior se existir
        const existing = document.getElementById('protection-message');
        if (existing) {
            existing.remove();
        }
        
        const notification = document.createElement('div');
        notification.id = 'protection-message';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #ff6b6b, #ee5a24);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            font-family: 'Inter', sans-serif;
            font-weight: 600;
            z-index: 999999;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            animation: slideIn 0.3s ease-out;
        `;
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        // Auto remover após 3 segundos
        setTimeout(() => {
            if (document.body.contains(notification)) {
                notification.style.animation = 'slideOut 0.3s ease-in';
                setTimeout(() => {
                    if (document.body.contains(notification)) {
                        document.body.removeChild(notification);
                    }
                }, 300);
            }
        }, 3000);
    }

    // Adicionar estilos CSS
    function addStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
            
            /* Proteção geral contra seleção */
            body {
                -webkit-user-select: none;
                -moz-user-select: none;
                -ms-user-select: none;
                user-select: none;
                -webkit-touch-callout: none;
                -webkit-tap-highlight-color: transparent;
            }
            
            /* Permitir seleção em inputs */
            input, textarea, [contenteditable] {
                -webkit-user-select: text !important;
                -moz-user-select: text !important;
                -ms-user-select: text !important;
                user-select: text !important;
            }
            
            /* Proteção de imagens */
            img {
                -webkit-user-drag: none;
                -khtml-user-drag: none;
                -moz-user-drag: none;
                -o-user-drag: none;
                user-drag: none;
                pointer-events: none;
            }
            
            /* Permitir clique em imagens que são links */
            a img {
                pointer-events: auto;
            }
        `;
        document.head.appendChild(style);
    }

    // Inicializar proteções
    function init() {
        addStyles();
        protectCopy();
        protectRightClick();
        protectImages();
        protectFiles();
        
        console.log('🛡️ Proteção básica ativada - LS DESIGN');
    }

    // Executar quando DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
