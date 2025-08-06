// IT Career Presentation App JavaScript - Fixed Version

class PresentationApp {
    constructor() {
        this.currentSlide = 0;
        this.totalSlides = 10;
        this.slides = document.querySelectorAll('.slide');
        this.quizAnswers = [];
        this.currentQuestion = 1;
        this.maxQuestions = 3;
        
        this.init();
    }
    
    init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setupEventListeners();
                this.updateProgress();
                this.updateActiveMenuItem();
            });
        } else {
            this.setupEventListeners();
            this.updateProgress();
            this.updateActiveMenuItem();
        }
    }
    
    setupEventListeners() {
        // Navigation buttons with better error handling
        const startBtn = document.getElementById('startBtn');
        
        if (startBtn) {
            startBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Start button clicked');
                this.nextSlide();
            });
        }
        
        // Menu functionality with better error handling
        const menuToggle = document.getElementById('menuToggle');
        if (menuToggle) {
            menuToggle.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Menu toggle clicked');
                this.toggleMenu();
            });
        }
        
        // Menu items
        document.querySelectorAll('.menu-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const slideId = e.target.getAttribute('data-slide');
                console.log('Menu item clicked:', slideId);
                this.navigateToSlide(slideId);
            });
        });
        
        // Quiz functionality
        this.setupQuiz();
        
        // Path cards interaction
        this.setupPathCards();
        
        // Timeline interaction
        this.setupTimeline();
        
        // Career type cards
        this.setupCareerTypes();
        
        // Final CTA
        const finalCTA = document.getElementById('finalCTA');
        if (finalCTA) {
            finalCTA.addEventListener('click', () => {
                alert('Redirecionando para o site de inscrições do Senac Tech!\n\nEm breve você será direcionado para:\nwww.senacrs.com.br');
            });
        }
        
        // Final CTA Main
        const finalCTAMain = document.getElementById('finalCTAMain');
        if (finalCTAMain) {
            finalCTAMain.addEventListener('click', () => {
                window.open('https://wa.me/5551989336194?text=Olá!%20Vi%20a%20apresentação%20sobre%20carreira%20em%20TI%20e%20gostaria%20de%20saber%20mais%20sobre%20os%20cursos%20do%20Senac%20Tech!', '_blank');
            });
        }
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        
        // Touch/swipe navigation
        this.setupTouchNavigation();
        
        console.log('Event listeners setup complete');
    }
    
    setupQuiz() {
        const quizOptions = document.querySelectorAll('.quiz-option');
        console.log('Setting up quiz with', quizOptions.length, 'options');
        
        quizOptions.forEach(option => {
            option.addEventListener('click', (e) => {
                e.preventDefault();
                const answer = e.target.getAttribute('data-answer');
                const questionNum = this.currentQuestion;
                
                console.log('Quiz answer selected:', answer, 'for question', questionNum);
                
                // Store answer
                this.quizAnswers[questionNum - 1] = answer;
                
                // Visual feedback
                e.target.style.background = 'var(--color-primary)';
                e.target.style.color = 'var(--color-btn-primary-text)';
                
                // Disable all options in the current question
                const currentQuestionDiv = e.target.closest('.quiz-question');
                const allOptions = currentQuestionDiv.querySelectorAll('.quiz-option');
                allOptions.forEach(opt => {
                    opt.style.pointerEvents = 'none';
                    if (opt !== e.target) {
                        opt.style.opacity = '0.5';
                    }
                });
                
                // Move to next question after delay
                setTimeout(() => {
                    this.nextQuizQuestion();
                }, 1000);
            });
        });
    }
    
    nextQuizQuestion() {
        const currentQuestionDiv = document.querySelector(`.quiz-question[data-question="${this.currentQuestion}"]`);
        
        if (this.currentQuestion < this.maxQuestions) {
            // Hide current question
            if (currentQuestionDiv) {
                currentQuestionDiv.classList.remove('active');
            }
            
            // Move to next question
            this.currentQuestion++;
            const nextQuestionDiv = document.querySelector(`.quiz-question[data-question="${this.currentQuestion}"]`);
            
            if (nextQuestionDiv) {
                nextQuestionDiv.classList.add('active');
                console.log('Moved to question', this.currentQuestion);
            }
        } else {
            // Hide current question and show result
            if (currentQuestionDiv) {
                currentQuestionDiv.classList.remove('active');
            }
            this.showQuizResult();
        }
    }
    
    showQuizResult() {
        const resultDiv = document.getElementById('quizResult');
        if (!resultDiv) {
            console.error('Quiz result div not found');
            return;
        }
        
        const resultIcon = resultDiv.querySelector('.result-icon');
        const resultTitle = resultDiv.querySelector('.result-title');
        const resultDescription = resultDiv.querySelector('.result-description');
        
        // Analyze answers
        const answerCounts = {};
        this.quizAnswers.forEach(answer => {
            if (answer) {
                answerCounts[answer] = (answerCounts[answer] || 0) + 1;
            }
        });
        
        console.log('Quiz answers:', this.quizAnswers);
        console.log('Answer counts:', answerCounts);
        
        // Find dominant profile
        let dominantProfile = 'creative'; // default
        let maxCount = 0;
        
        Object.keys(answerCounts).forEach(profile => {
            if (answerCounts[profile] > maxCount) {
                maxCount = answerCounts[profile];
                dominantProfile = profile;
            }
        });
        
        const profiles = {
            creative: {
                icon: '🎨',
                title: 'Perfil Criativo',
                description: 'Você tem tendência para desenvolvimento de software, UI/UX design e soluções inovadoras. Considere áreas como desenvolvimento front-end, jogos ou startups.'
            },
            analytical: {
                icon: '📊',
                title: 'Perfil Analítico',
                description: 'Você se identifica com dados e análises. Ciência de dados, Business Intelligence e análise de sistemas podem ser ideais para você.'
            },
            security: {
                icon: '🛡️',
                title: 'Perfil de Segurança',
                description: 'Você demonstra interesse em proteção e controle. Segurança da informação, auditoria de sistemas e compliance são áreas promissoras.'
            },
            leadership: {
                icon: '👑',
                title: 'Perfil de Liderança',
                description: 'Você tem potencial para gestão e coordenação. Considere gerência de projetos, arquitetura de sistemas e consultoria em TI.'
            }
        };
        
        const profile = profiles[dominantProfile];
        
        if (resultIcon) resultIcon.textContent = profile.icon;
        if (resultTitle) resultTitle.textContent = profile.title;
        if (resultDescription) resultDescription.textContent = profile.description;
        
        // Show result with animation
        resultDiv.classList.remove('hidden');
        resultDiv.style.opacity = '0';
        resultDiv.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            resultDiv.style.transition = 'all 0.5s ease-out';
            resultDiv.style.opacity = '1';
            resultDiv.style.transform = 'translateY(0)';
        }, 100);
        
        console.log('Quiz result shown:', dominantProfile);
    }
    
    setupPathCards() {
        const pathCards = document.querySelectorAll('.path-card');
        console.log('Setting up', pathCards.length, 'path cards');
        
        pathCards.forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                const details = card.querySelector('.path-details');
                
                if (!details) {
                    console.log('No details found for card');
                    return;
                }
                
                const isHidden = details.classList.contains('hidden');
                
                // Close all other cards
                pathCards.forEach(otherCard => {
                    if (otherCard !== card) {
                        const otherDetails = otherCard.querySelector('.path-details');
                        if (otherDetails) {
                            otherDetails.classList.add('hidden');
                        }
                        otherCard.style.transform = '';
                        otherCard.style.background = '';
                        otherCard.style.borderColor = '';
                    }
                });
                
                // Toggle current card
                if (isHidden) {
                    details.classList.remove('hidden');
                    card.style.transform = 'scale(1.02)';
                    card.style.background = 'var(--color-bg-1)';
                    card.style.borderColor = 'var(--color-primary)';
                    console.log('Card expanded');
                } else {
                    details.classList.add('hidden');
                    card.style.transform = '';
                    card.style.background = '';
                    card.style.borderColor = '';
                    console.log('Card collapsed');
                }
            });
        });
    }
    
    setupTimeline() {
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        timelineItems.forEach((item, index) => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Remove active class from all items
                timelineItems.forEach(ti => ti.classList.remove('timeline-active'));
                
                // Add active class to clicked item
                item.classList.add('timeline-active');
                
                // Visual feedback
                const marker = item.querySelector('.timeline-marker');
                if (marker) {
                    marker.style.background = 'var(--color-primary)';
                    marker.style.transform = 'scale(1.1)';
                    
                    setTimeout(() => {
                        marker.style.transform = 'scale(1)';
                    }, 200);
                }
            });
        });
    }
    
    setupCareerTypes() {
        const careerCards = document.querySelectorAll('.career-type-card');
        
        careerCards.forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Remove active state from all cards
                careerCards.forEach(c => {
                    c.classList.remove('career-active');
                    c.style.background = '';
                    c.style.borderColor = '';
                });
                
                // Add active state to clicked card
                card.classList.add('career-active');
                card.style.background = 'var(--color-bg-1)';
                card.style.borderColor = 'var(--color-primary)';
            });
        });
    }
    
    setupTouchNavigation() {
        let startX = 0;
        let startY = 0;
        
        document.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        }, { passive: true });
        
        document.addEventListener('touchend', (e) => {
            if (!startX || !startY) return;
            
            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;
            
            const diffX = startX - endX;
            const diffY = startY - endY;
            
            // Only trigger if horizontal swipe is more significant than vertical
            if (Math.abs(diffX) > Math.abs(diffY)) {
                if (Math.abs(diffX) > 50) { // Minimum swipe distance
                    if (diffX > 0) {
                        this.nextSlide();
                    } else {
                        this.prevSlide();
                    }
                }
            }
            
            startX = 0;
            startY = 0;
        }, { passive: true });
    }
    
    nextSlide() {
        if (this.currentSlide < this.totalSlides - 1) {
            console.log('Moving to next slide:', this.currentSlide + 1);
            
            // Remove active from current slide
            this.slides[this.currentSlide].classList.remove('active');
            this.slides[this.currentSlide].classList.add('prev');
            
            // Move to next slide
            this.currentSlide++;
            
            // Add active to new slide
            this.slides[this.currentSlide].classList.add('active');
            this.slides[this.currentSlide].classList.remove('prev');
            
            this.updateProgress();
            this.updateActiveMenuItem();
            this.animateSlideElements();
        } else {
            console.log('Already at last slide');
        }
    }
    
    prevSlide() {
        if (this.currentSlide > 0) {
            console.log('Moving to previous slide:', this.currentSlide - 1);
            
            // Remove active from current slide
            this.slides[this.currentSlide].classList.remove('active');
            
            // Move to previous slide
            this.currentSlide--;
            
            // Add active to new slide
            this.slides[this.currentSlide].classList.add('active');
            this.slides[this.currentSlide].classList.remove('prev');
            
            this.updateProgress();
            this.updateActiveMenuItem();
            this.animateSlideElements();
        } else {
            console.log('Already at first slide');
        }
    }
    
    navigateToSlide(slideId) {
        console.log('Navigating to slide:', slideId);
        const targetSlide = document.getElementById(slideId);
        
        if (!targetSlide) {
            console.error('Target slide not found:', slideId);
            return;
        }
        
        const slideIndex = Array.from(this.slides).indexOf(targetSlide);
        if (slideIndex === -1) {
            console.error('Slide index not found');
            return;
        }
        
        // Remove active from current slide
        this.slides[this.currentSlide].classList.remove('active');
        this.slides[this.currentSlide].classList.remove('prev');
        
        // Set new current slide
        this.currentSlide = slideIndex;
        
        // Add active to new slide
        this.slides[this.currentSlide].classList.add('active');
        
        this.updateProgress();
        this.updateActiveMenuItem();
        this.animateSlideElements();
        this.toggleMenu(); // Close menu after navigation
    }
    
    updateProgress() {
        const progress = ((this.currentSlide + 1) / this.totalSlides) * 100;
        const progressBar = document.getElementById('progressBar');
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }
    }
    
    updateActiveMenuItem() {
        // Remove active class from all menu items
        document.querySelectorAll('.menu-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Add active class to current menu item
        const currentSlideId = this.slides[this.currentSlide].id;
        const currentMenuItem = document.querySelector(`[data-slide="${currentSlideId}"]`);
        if (currentMenuItem) {
            currentMenuItem.classList.add('active');
        }
    }
    
    toggleMenu() {
        const menuContent = document.getElementById('menuContent');
        const menuToggle = document.getElementById('menuToggle');
        
        if (!menuContent || !menuToggle) {
            console.error('Menu elements not found');
            return;
        }
        
        const isHidden = menuContent.classList.contains('hidden');
        console.log('Menu toggle - currently hidden:', isHidden);
        
        if (isHidden) {
            menuContent.classList.remove('hidden');
            menuToggle.textContent = '✕';
            menuContent.style.display = 'block';
            console.log('Menu opened');
        } else {
            menuContent.classList.add('hidden');
            menuToggle.textContent = '☰';
            setTimeout(() => {
                menuContent.style.display = 'none';
            }, 300);
            console.log('Menu closed');
        }
    }
    
    animateSlideElements() {
        const currentSlideElement = this.slides[this.currentSlide];
        
        // Reset any previous animations
        const animatedElements = currentSlideElement.querySelectorAll('[data-animate]');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
        });
        
        // Animate elements based on slide
        setTimeout(() => {
            animatedElements.forEach((el, index) => {
                setTimeout(() => {
                    el.style.transition = 'all 0.6s ease-out';
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }, index * 100);
            });
        }, 100);
    }
    
    handleKeyPress(e) {
        // Don't interfere if user is typing in an input
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            return;
        }
        
        switch (e.key) {
            case 'ArrowRight':
            case ' ':
                e.preventDefault();
                this.nextSlide();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                this.prevSlide();
                break;
            case 'Escape':
                const menuContent = document.getElementById('menuContent');
                if (menuContent && !menuContent.classList.contains('hidden')) {
                    this.toggleMenu();
                }
                break;
            case 'Home':
                e.preventDefault();
                this.navigateToSlide('slide-welcome');
                break;
            case 'End':
                e.preventDefault();
                this.navigateToSlide('slide-8');
                break;
        }
    }
}

// Initialize the application
let app;

function initializeApp() {
    console.log('Initializing presentation app...');
    app = new PresentationApp();
    
    // Add loading fade-in effect
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in-out';
        document.body.style.opacity = '1';
    }, 100);
    
    // Show welcome notification
    setTimeout(() => {
        showNotification('Use as setas do teclado ou botões para navegar!', 'info');
    }, 2000);
    
    console.log('App initialized successfully');
}

// Utility function for notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    
    const colors = {
        info: '#32809d',
        success: '#32809d',
        warning: '#a84b2f',
        error: '#c0152f'
    };
    
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '12px 20px',
        borderRadius: '8px',
        backgroundColor: colors[type] || colors.info,
        color: 'white',
        fontWeight: '500',
        zIndex: '9999',
        opacity: '0',
        transform: 'translateX(100%)',
        transition: 'all 0.3s ease-out',
        maxWidth: '300px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    });
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Hide and remove notification
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('Page hidden - pausing animations');
    } else {
        console.log('Page visible - resuming animations');
    }
});

// Handle errors gracefully
window.addEventListener('error', (e) => {
    console.error('Application error:', e.error);
    showNotification('Ocorreu um erro. Recarregue a página se necessário.', 'error');
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
    e.preventDefault();
});

console.log('Presentation app script loaded successfully');