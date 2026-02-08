import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                about: resolve(__dirname, 'about.html'),
                services: resolve(__dirname, 'services.html'),
                gallery: resolve(__dirname, 'gallery.html'),
                testimonials: resolve(__dirname, 'testimonials.html'),
                contact: resolve(__dirname, 'contact.html'),
                dentalImplants: resolve(__dirname, 'services/dental-implants.html'),
                rootCanal: resolve(__dirname, 'services/root-canal.html'),
                orthodontics: resolve(__dirname, 'services/orthodontics.html'),
                teethWhitening: resolve(__dirname, 'services/teeth-whitening.html'),
                kidsDentistry: resolve(__dirname, 'services/kids-dentistry.html'),
            },
        },
    },
});
