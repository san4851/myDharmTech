/**
 * WhatsApp Chat Button Injector
 * Automatically injects a sticky WhatsApp chat button on all pages
 */
(function () {
    function initWhatsAppButton() {
        // Check if button already exists to avoid duplicates
        if (document.querySelector('.whatsapp-btn-container')) {
            return;
        }

        // Create the button container
        const container = document.createElement('div');
        container.className = 'whatsapp-btn-container';
        container.setAttribute('role', 'complementary');
        container.setAttribute('aria-label', 'WhatsApp Chat');

        // Create the button link
        const button = document.createElement('a');
        button.className = 'whatsapp-btn';
        button.href = 'https://wa.me/message/XHJWX2OZZO3QC1?src=qr';
        button.target = '_blank';
        button.rel = 'noopener noreferrer';
        button.title = 'Chat with us on WhatsApp';
        button.setAttribute('aria-label', 'Open WhatsApp chat');

        // Create the icon
        const icon = document.createElement('span');
        icon.className = 'whatsapp-icon';
        icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-1.364.746-2.511 1.776-3.330 3.048C3.172 10.79 2.73 12.271 2.73 13.84c0 1.752.361 3.429 1.080 5.009l-1.153 3.597 3.753-1.206c1.467.823 3.112 1.249 4.869 1.249h.004c5.552 0 10.055-4.513 10.055-10.055 0-2.68-1.062-5.192-2.996-7.08-1.933-1.889-4.511-2.93-7.238-2.93"/>
        </svg>`;

        // Create the text
        const text = document.createElement('span');
        text.className = 'whatsapp-text';
        text.textContent = 'Chat';

        // Append icon and text to button
        button.appendChild(icon);
        button.appendChild(text);

        // Append button to container
        container.appendChild(button);

        // Append container to body
        document.body.appendChild(container);

        // Log for debugging (optional)
        console.log('[WhatsApp Button] Successfully injected');
    }

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initWhatsAppButton);
    } else {
        initWhatsAppButton();
    }

    // Also reinitialize if dynamic content is loaded (for SPAs)
    if (window.MutationObserver) {
        const observer = new MutationObserver(function(mutations) {
            // Only reinit if the button was removed
            if (!document.querySelector('.whatsapp-btn-container')) {
                initWhatsAppButton();
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: false
        });
    }
})();
