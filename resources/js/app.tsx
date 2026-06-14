import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';

createInertiaApp({
    resolve: async (name) => {
        const pages = import.meta.glob('./Pages/**/*.tsx');

        const page = pages[`./Pages/${name}.tsx`] as () => Promise<any>;

        return page();
    },

    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
});