(function () {
    const body = document.body;
    const activeNav = body.dataset.activeNav || "";
    const basePath = body.dataset.basePath ?? "../";

    const navItems = [
        { key: "home", label: "Home", href: "" },
        { key: "about", label: "About", href: "about/" },
        { key: "services", label: "Services", href: "services/" },
        { key: "industries", label: "Industries", href: "industries/" },
        { key: "approach", label: "Approach", href: "approach/" },
        { key: "why-mydharm", label: "Why myDharm", href: "why-choose/" },
        { key: "training", label: "Training", href: "training/" },
        { key: "contact", label: "Contact", href: "contact/" }
    ];

    const navTarget = document.querySelector("[data-shared-nav]");
    if (navTarget) {
        const navLinks = navItems.map((item) => {
            const activeClass = item.key === activeNav ? " active" : "";
            return '<li class="nav-item"><a class="nav-link' + activeClass + '" href="' + basePath + item.href + '">' + item.label + '</a></li>';
        }).join("");

        navTarget.innerHTML =
            '<nav class="navbar navbar-expand-lg navbar-dark bg-dark-custom fixed-top">' +
                '<div class="container">' +
                    '<a class="navbar-brand" href="' + basePath + '" aria-label="myDharm Technologies Home">' +
                        '<img src="' + basePath + 'logo/myDharm-Technologies-logo.png" alt="myDharm Technologies Logo" class="navbar-logo" width="40" height="40" loading="eager">' +
                    '</a>' +
                    '<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMain" aria-controls="navMain" aria-expanded="false" aria-label="Toggle navigation">' +
                        '<span class="navbar-toggler-icon"></span>' +
                    '</button>' +
                    '<div class="collapse navbar-collapse" id="navMain">' +
                        '<ul class="navbar-nav ms-auto">' + navLinks + '</ul>' +
                    '</div>' +
                '</div>' +
            '</nav>';
    }

    const footerTarget = document.querySelector("[data-shared-footer]");
    if (footerTarget) {
        footerTarget.innerHTML =
            '<footer class="shared-footer text-center" role="contentinfo" itemscope itemtype="https://schema.org/WPFooter">' +
                '<div class="container">' +
                    '<p class="mb-2">&copy; <span itemprop="copyrightYear">2026</span> <span itemprop="copyrightHolder" itemscope itemtype="https://schema.org/Organization"><span itemprop="name">myDharm Technologies</span></span>. All rights reserved.</p>' +
                    '<p class="mb-2">Tech for Business. Skills for Students.</p>' +
                    '<p class="mb-0"><a href="' + basePath + 'privacy-policy/">Privacy Policy</a></p>' +
                '</div>' +
            '</footer>';
    }

    // Initialize WhatsApp button
    function initWhatsAppButton() {
        if (document.querySelector('.whatsapp-btn-container')) {
            return;
        }

        const container = document.createElement('div');
        container.className = 'whatsapp-btn-container';
        container.setAttribute('role', 'complementary');
        container.setAttribute('aria-label', 'WhatsApp Chat');

        // Create notification badge
        const badge = document.createElement('span');
        badge.className = 'whatsapp-badge';
        badge.textContent = '1';
        badge.setAttribute('aria-label', 'New message');

        // Create floating label
        const label = document.createElement('div');
        label.className = 'whatsapp-label';
        label.innerHTML = '<span class="whatsapp-label-text">👋 Need help?</span>';

        const button = document.createElement('a');
        button.className = 'whatsapp-btn';
        button.href = 'https://wa.me/message/XHJWX2OZZO3QC1?src=qr';
        button.target = '_blank';
        button.rel = 'noopener noreferrer';
        button.title = 'Chat with us on WhatsApp';
        button.setAttribute('aria-label', 'Open WhatsApp chat');

        const icon = document.createElement('span');
        icon.className = 'whatsapp-icon';
        icon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-1.364.746-2.511 1.776-3.330 3.048C3.172 10.79 2.73 12.271 2.73 13.84c0 1.752.361 3.429 1.080 5.009l-1.153 3.597 3.753-1.206c1.467.823 3.112 1.249 4.869 1.249h.004c5.552 0 10.055-4.513 10.055-10.055 0-2.68-1.062-5.192-2.996-7.08-1.933-1.889-4.511-2.93-7.238-2.93"/></svg>';

        const text = document.createElement('span');
        text.className = 'whatsapp-text';
        text.textContent = 'Chat';

        button.appendChild(badge);
        button.appendChild(icon);
        button.appendChild(text);
        container.appendChild(label);
        container.appendChild(button);
        document.body.appendChild(container);

        // Hide label after 8 seconds if user hasn't interacted
        setTimeout(() => {
            if (label && !container.classList.contains('interacted')) {
                label.classList.add('hide-label');
            }
        }, 8000);

        // Show label again on hover
        button.addEventListener('mouseenter', () => {
            label.classList.remove('hide-label');
        });

        button.addEventListener('mouseleave', () => {
            if (!container.classList.contains('interacted')) {
                setTimeout(() => {
                    label.classList.add('hide-label');
                }, 3000);
            }
        });

        button.addEventListener('click', () => {
            container.classList.add('interacted');
            label.classList.add('hide-label');
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initWhatsAppButton);
    } else {
        initWhatsAppButton();
    }
})();
