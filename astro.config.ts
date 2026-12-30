import { defineConfig } from 'astro/config';
import { empresa } from './src/config/empresa';
import { listarPendencias } from './src/lib/publicacao';

export default defineConfig({
  site: empresa.site ?? undefined,
  trailingSlash: 'always',
  // Arquivos separados permitem uma política de segurança sem código embutido.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [
    {
      name: 'bloqueio-de-publicacao',
      hooks: {
        'astro:build:start': () => {
          if (process.env.PUBLICAR !== 'true') return;
          const pendencias = listarPendencias(empresa);
          if (pendencias.length > 0) {
            throw new Error(`Publicação bloqueada. Falta definir: ${pendencias.join('; ')}.`);
          }
        },
      },
    },
  ],
});
