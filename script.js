// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Contact card functionality
    const initContactCard = () => {
        const chatWidget = document.getElementById('contactWidget');
        
        if (chatWidget) {
            // Show contact card after 5 seconds
            setTimeout(() => {
                chatWidget.classList.add('show');
                chatWidget.setAttribute('aria-hidden', 'false');
                
                // Add entrance animation
                chatWidget.style.animation = 'slideInUp 0.5s ease-out';
                
            }, 5000);
        }
    };

    // Close contact card function (global)
    window.closeChat = () => {
        const chatWidget = document.getElementById('contactWidget');
        if (chatWidget) {
            chatWidget.style.animation = 'slideOutDown 0.3s ease-in';
            setTimeout(() => {
                chatWidget.classList.remove('show');
                chatWidget.setAttribute('aria-hidden', 'true');
                chatWidget.style.animation = '';
            }, 300);
        }
    };

    // Add click tracking for contact buttons
    const trackContactClicks = () => {
        const whatsappButtons = document.querySelectorAll('.btn-whatsapp, .whatsapp-float-btn, .contact-card-btn');
        
        whatsappButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                // Add simple click animation
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
                
                console.log('Contact button clicked - Cecília Noda');
            });
        });
    };

    // Add dynamic styles for animations
    const addChatStyles = () => {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px) scale(0.95);
                }
                to {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
            }
            
            @keyframes slideOutDown {
                from {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
                to {
                    opacity: 0;
                    transform: translateY(30px) scale(0.95);
                }
            }
        `;
        document.head.appendChild(style);
    };

    // Initialize only essential functions
    const init = () => {
        initContactCard();
        trackContactClicks();
        addChatStyles();
        
        console.log('Cartão de contato de Cecília Noda inicializado.');
    };

    // Run initialization
    init();
});

