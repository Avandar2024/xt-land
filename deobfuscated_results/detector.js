'use strict';
((() => {
    function d(n) {
        ;
        function _(E) {
            n.postMessage({
                key: '__VUE_DEVTOOLS_VUE_DETECTED_EVENT__',
                data: E
            }, '*');
        }
        function t() {
            if (window.__VUE_DEVTOOLS_VUE2_APP_DETECTED__ && _({
                    devtoolsEnabled: false,
                    vueDetected: false,
                    nuxtDetected: false,
                    vue2Detected: true,
                    vitePluginDetected: false,
                    vitePluginClientUrl: ''
                }), !!window.__NUXT__) {
                _({
                    devtoolsEnabled: window.__VUE_DEVTOOLS_GLOBAL_HOOK__ && window.__VUE_DEVTOOLS_GLOBAL_HOOK__.enabled,
                    vueDetected: true,
                    nuxtDetected: true,
                    vitePluginDetected: !!window.__VUE_DEVTOOLS_VITE_PLUGIN_DETECTED__,
                    vitePluginClientUrl: window.__VUE_DEVTOOLS_VITE_PLUGIN_CLIENT_URL__
                });
                return;
            }
            if (!!window.__VITEPRESS__) {
                _({
                    devtoolsEnabled: window.__VUE_DEVTOOLS_GLOBAL_HOOK__ && window.__VUE_DEVTOOLS_GLOBAL_HOOK__.enabled,
                    vueDetected: true,
                    vitePressDetected: true,
                    vitePluginDetected: !!window.__VUE_DEVTOOLS_VITE_PLUGIN_DETECTED__,
                    vitePluginClientUrl: window.__VUE_DEVTOOLS_VITE_PLUGIN_CLIENT_URL__
                });
                return;
            }
            if (!!window.__VUE__) {
                _({
                    devtoolsEnabled: window.__VUE_DEVTOOLS_GLOBAL_HOOK__ && window.__VUE_DEVTOOLS_GLOBAL_HOOK__.enabled,
                    vueDetected: true,
                    vitePluginDetected: !!window.__VUE_DEVTOOLS_VITE_PLUGIN_DETECTED__,
                    vitePluginClientUrl: window.__VUE_DEVTOOLS_VITE_PLUGIN_CLIENT_URL__
                });
                return;
            }
            10--;
            setTimeout(() => {
                t();
            }, 1000);
            1000 *= 5;
        }
        setTimeout(() => {
            t();
        }, 100);
    }
    document instanceof Document && d(window);
})());