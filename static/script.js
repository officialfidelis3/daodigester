// Main JavaScript functionality for DAO Governance Explorer

document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips if Bootstrap tooltips are needed
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Format timestamps
    formatTimestamps();
    
    // Add copy functionality for API URLs
    addCopyFunctionality();
    
    // Add smooth scrolling for anchor links
    addSmoothScrolling();
});

/**
 * Format Unix timestamps to readable dates
 */
function formatTimestamps() {
    const timestamps = document.querySelectorAll('[data-timestamp]');
    timestamps.forEach(element => {
        const timestamp = parseInt(element.getAttribute('data-timestamp'));
        if (timestamp) {
            const date = new Date(timestamp * 1000);
            element.textContent = date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
        }
    });
}

/**
 * Add copy to clipboard functionality for API URLs
 */
function addCopyFunctionality() {
    const codeElements = document.querySelectorAll('code');
    codeElements.forEach(code => {
        if (code.textContent.includes('/api/proposals')) {
            code.style.cursor = 'pointer';
            code.title = 'Click to copy';
            
            code.addEventListener('click', function() {
                navigator.clipboard.writeText(code.textContent).then(() => {
                    // Show temporary success message
                    const originalText = code.textContent;
                    code.textContent = 'Copied!';
                    code.style.color = 'var(--bs-success)';
                    
                    setTimeout(() => {
                        code.textContent = originalText;
                        code.style.color = '';
                    }, 2000);
                }).catch(err => {
                    console.error('Failed to copy text: ', err);
                });
            });
        }
    });
}

/**
 * Add smooth scrolling for anchor links
 */
function addSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Show loading state for form submissions
 */
function showLoadingState(button, loadingText = 'Loading...') {
    const originalHTML = button.innerHTML;
    button.innerHTML = `<span class="spinner-border spinner-border-sm me-2"></span>${loadingText}`;
    button.disabled = true;
    
    return function() {
        button.innerHTML = originalHTML;
        button.disabled = false;
    };
}

/**
 * Utility function to format large numbers
 */
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

/**
 * Enhance proposal cards with additional interactions
 */
function enhanceProposalCards() {
    const proposalCards = document.querySelectorAll('.card');
    
    proposalCards.forEach(card => {
        // Add keyboard navigation
        card.setAttribute('tabindex', '0');
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                const link = card.querySelector('a[href*="snapshot.org"]');
                if (link) {
                    window.open(link.href, '_blank');
                }
            }
        });
        
        // Add hover effects for better UX
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.transition = 'transform 0.2s ease-in-out';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

/**
 * Handle form validation
 */
function validateForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const daoNameInput = form.querySelector('input[name="dao_name"]');
            
            if (daoNameInput) {
                const daoName = daoNameInput.value.trim();
                
                // Basic validation
                if (!daoName) {
                    e.preventDefault();
                    showAlert('Please enter a DAO name', 'error');
                    return;
                }
                
                // Clean the input - allow dots for .eth spaces
                daoNameInput.value = daoName.toLowerCase().replace(/[^a-z0-9.-]/g, '');
            }
        });
    });
}

/**
 * Show alert messages dynamically
 */
function showAlert(message, type = 'info') {
    const alertContainer = document.querySelector('.container');
    const alert = document.createElement('div');
    alert.className = `alert alert-${type === 'error' ? 'danger' : type} alert-dismissible fade show`;
    alert.innerHTML = `
        <i data-feather="info" class="me-2"></i>
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    alertContainer.insertBefore(alert, alertContainer.firstChild);
    
    // Replace feather icons in the new alert
    feather.replace();
    
    // Auto-dismiss after 5 seconds
    setTimeout(() => {
        if (alert.parentNode) {
            alert.remove();
        }
    }, 5000);
}

/**
 * Lazy load proposal descriptions
 */
function setupLazyLoading() {
    const proposalBodies = document.querySelectorAll('.proposal-body');
    
    proposalBodies.forEach(body => {
        const fullText = body.getAttribute('data-full-text');
        if (fullText && fullText.length > 500) {
            const showMoreBtn = document.createElement('button');
            showMoreBtn.className = 'btn btn-link btn-sm p-0 mt-2';
            showMoreBtn.textContent = 'Show more';
            
            showMoreBtn.addEventListener('click', function() {
                const p = body.querySelector('p');
                if (this.textContent === 'Show more') {
                    p.innerHTML = fullText;
                    this.textContent = 'Show less';
                } else {
                    p.innerHTML = fullText.substring(0, 500) + '...';
                    this.textContent = 'Show more';
                }
            });
            
            body.appendChild(showMoreBtn);
        }
    });
}

// Initialize enhanced features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    enhanceProposalCards();
    validateForms();
    setupLazyLoading();
});

// Handle browser back/forward navigation
window.addEventListener('popstate', function(e) {
    if (e.state && e.state.page) {
        // Handle SPA-like navigation if needed
        console.log('Navigation state:', e.state);
    }
});

// Add PWA-like features for mobile
if ('serviceWorker' in navigator) {
    // Register service worker for offline functionality (optional enhancement)
    console.log('Service Worker support detected');
}

// Export functions for potential use in other scripts
window.DAOExplorer = {
    formatNumber,
    showAlert,
    showLoadingState
};
