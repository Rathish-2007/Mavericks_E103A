// Get DOM elements
const openPopupBtn = document.getElementById('openPopup');
const closePopupBtn = document.getElementById('closePopup');
const popup = document.getElementById('websitePopup');
const websiteFrame = document.getElementById('websiteFrame');
const businessTypeInput = document.getElementById('businessType');
const websiteUrlInput = document.getElementById('websiteUrl');
const popupBusinessType = document.getElementById('popupBusinessType');
const exampleBtns = document.querySelectorAll('.example-btn');
const popupContent = document.querySelector('.popup-content');
const adClose = document.querySelector('.ad-close');
const bottomAd = document.querySelector('.bottom-ad');

// Function to validate URL
function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

// Function to ensure URL has protocol
function ensureProtocol(url) {
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        return 'https://' + url;
    }
    return url;
}

// Function to open popup
function openPopup(businessType, websiteUrl) {
    if (!businessType.trim()) {
        alert('Please enter a business type!');
        return;
    }

    if (!websiteUrl.trim()) {
        alert('Please enter a website URL!');
        return;
    }

    // Ensure URL has protocol
    const formattedUrl = ensureProtocol(websiteUrl);

    if (!isValidUrl(formattedUrl)) {
        alert('Please enter a valid URL!');
        return;
    }

    // Set business type in popup header
    popupBusinessType.textContent = businessType;

    // Add loading state
    popupContent.classList.add('loading');

    // Set iframe source
    websiteFrame.src = formattedUrl;

    // Show popup
    popup.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Show ad when popup opens
    if (bottomAd) {
        bottomAd.style.display = 'block';
    }

    // Remove loading state when iframe loads
    websiteFrame.onload = function() {
        popupContent.classList.remove('loading');
    };
}

// Function to close popup
function closePopup() {
    popup.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Hide ad when popup closes
    if (bottomAd) {
        bottomAd.style.display = 'none';
    }
    
    // Clear iframe after animation
    setTimeout(() => {
        websiteFrame.src = '';
        popupContent.classList.remove('loading');
    }, 400);
}

// Event listener for open popup button
openPopupBtn.addEventListener('click', () => {
    const businessType = businessTypeInput.value;
    const websiteUrl = websiteUrlInput.value;
    openPopup(businessType, websiteUrl);
});

// Event listener for close popup button
closePopupBtn.addEventListener('click', closePopup);

// Event listener for clicking outside popup
popup.addEventListener('click', (e) => {
    if (e.target === popup) {
        closePopup();
    }
});

// Event listener for ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup.classList.contains('active')) {
        closePopup();
    }
});

// Event listeners for example buttons
exampleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const url = btn.getAttribute('data-url');
        const type = btn.getAttribute('data-type');
        
        // Fill inputs
        businessTypeInput.value = type;
        websiteUrlInput.value = url;
        
        // Open popup directly
        openPopup(type, url);
    });
});

// Event listener for ad close button
if (adClose) {
    adClose.addEventListener('click', () => {
        bottomAd.style.animation = 'slideDownAd 0.5s ease';
        setTimeout(() => {
            bottomAd.style.display = 'none';
            bottomAd.style.animation = 'slideUpAd 0.5s ease';
        }, 500);
    });
}

// Event listener for "Shop Now" button in ad
const adCta = document.querySelector('.ad-cta');
if (adCta) {
    adCta.addEventListener('click', () => {
        alert('Thank you for your interest! Redirecting to our shop...');
        // You can also redirect to a specific page here
        // window.open('https://yourshop.com', '_blank');
    });
}

// Allow Enter key to open popup
websiteUrlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        openPopupBtn.click();
    }
});

businessTypeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        websiteUrlInput.focus();
    }
});

// Prevent iframe from capturing scroll when popup is scrollable
websiteFrame.addEventListener('load', function() {
    try {
        // This may not work for cross-origin iframes due to security restrictions
        websiteFrame.contentWindow.document.body.style.overflow = 'auto';
    } catch (e) {
        console.log('Cross-origin iframe - scroll handling by browser');
    }
});

// Add CSS animation for slide down (for ad close)
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDownAd {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);