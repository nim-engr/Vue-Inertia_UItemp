let hopeUiLoaded = false;

function loadScript(src) {
    return new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[data-hope-src="${src}"]`);

        if (existing) {
            resolve();
            return;
        }

        const script = document.createElement('script');
        script.src = src;
        script.defer = true;
        script.dataset.hopeSrc = src;

        script.onload = () => resolve();
        script.onerror = () => reject(new Error(`Failed to load ${src}`));

        document.body.appendChild(script);
    });
}

export async function loadHopeUiScripts() {
    if (hopeUiLoaded) {
        if (window.AOS) {
            window.AOS.init();
        }
        return;
    }

    const scripts = [
        '/assets/js/core/libs.min.js',
        '/assets/js/core/external.min.js',
        '/assets/js/charts/widgetcharts.js',
        '/assets/js/charts/vectore-chart.js',
        '/assets/js/charts/dashboard.js',
        '/assets/js/plugins/fslightbox.js',
        '/assets/js/plugins/setting.js',
        '/assets/js/plugins/slider-tabs.js',
        '/assets/js/plugins/form-wizard.js',
        '/assets/vendor/aos/dist/aos.js',
        '/assets/js/hope-ui.js',
    ];

    for (const src of scripts) {
        await loadScript(src);
    }

    hopeUiLoaded = true;

    if (window.AOS) {
        window.AOS.init();
    }
}