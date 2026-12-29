import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import fs from 'fs';
import {defineConfig, Plugin} from 'vite';

const rootDir = import.meta.dirname ?? path.resolve('.');

function syncImagesPlugin(): Plugin {
  const syncFiles = () => {
    const rootPath = path.resolve(rootDir, 'images.json');
    const publicPath = path.resolve(rootDir, 'public', 'images.json');
    const rootExists = fs.existsSync(rootPath);
    const publicExists = fs.existsSync(publicPath);

    if (rootExists && publicExists) {
      const rootMtime = fs.statSync(rootPath).mtimeMs;
      const publicMtime = fs.statSync(publicPath).mtimeMs;
      if (rootMtime > publicMtime) {
        fs.copyFileSync(rootPath, publicPath);
      } else if (publicMtime > rootMtime) {
        fs.copyFileSync(publicPath, rootPath);
      }
    } else if (rootExists && !publicExists) {
      fs.mkdirSync(path.resolve(rootDir, 'public'), {recursive: true});
      fs.copyFileSync(rootPath, publicPath);
    } else if (publicExists && !rootExists) {
      fs.copyFileSync(publicPath, rootPath);
    }
  };

  return {
    name: 'sync-images-json',
    buildStart() {
      syncFiles();
    },
    configureServer(server) {
      syncFiles();
      server.middlewares.use((req, res, next) => {
        if (req.url && (req.url === '/images.json' || req.url.startsWith('/images.json?'))) {
          syncFiles();
          const publicPath = path.resolve(rootDir, 'public', 'images.json');
          if (fs.existsSync(publicPath)) {
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
            res.end(fs.readFileSync(publicPath, 'utf-8'));
            return;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [tailwindcss(), syncImagesPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(rootDir, 'index.html'),
          about: path.resolve(rootDir, 'about.html'),
          website: path.resolve(rootDir, 'website.html'),
          websitedetail: path.resolve(rootDir, 'website-detail.html'),
          contact: path.resolve(rootDir, 'contact.html'),
          uxui: path.resolve(rootDir, 'ux-ui.html'),
          uxuidetail: path.resolve(rootDir, 'ux-ui-detail.html'),
          youtube: path.resolve(rootDir, 'youtube.html'),
          instagram: path.resolve(rootDir, 'instagram.html'),
          socialmedia: path.resolve(rootDir, 'social-media.html'),
          photography: path.resolve(rootDir, 'photography.html'),
          models: path.resolve(rootDir, 'models.html'),
          modeldetail: path.resolve(rootDir, 'model-detail.html'),
          effects: path.resolve(rootDir, 'effects.html'),
          effectdetail: path.resolve(rootDir, 'effect-detail.html'),
          videoediting: path.resolve(rootDir, 'video-editing.html'),
          imageediting: path.resolve(rootDir, 'image-editing.html'),
          editedimages: path.resolve(rootDir, 'edited-images.html'),
          productproject: path.resolve(rootDir, 'product-project.html'),
          editorialdesign: path.resolve(rootDir, 'editorial-design.html'),
          editorialdetail: path.resolve(rootDir, 'editorial-detail.html'),
          communicationdesign: path.resolve(rootDir, 'communication-design.html'),
          communicationdetail: path.resolve(rootDir, 'communication-detail.html'),
          drawings: path.resolve(rootDir, 'drawings.html'),
          exhibitions: path.resolve(rootDir, 'exhibitions.html'),
          printmaking: path.resolve(rootDir, 'printmaking.html'),
          paintings: path.resolve(rootDir, 'paintings.html'),
          artworkdetail: path.resolve(rootDir, 'artwork-detail.html'),
          freemockups: path.resolve(rootDir, 'free-mockups.html'),
        },
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
