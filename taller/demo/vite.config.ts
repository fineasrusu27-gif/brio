import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Un único app.html con todo dentro, junto al index.html de la demo (escrito a mano).
export default defineConfig({
  root: import.meta.dirname,
  publicDir: false,
  define: {
    'import.meta.env.VITE_SUPABASE_URL': '"https://demo.supabase.co"',
    'import.meta.env.VITE_SUPABASE_ANON_KEY': '"clave-publica"',
    'import.meta.env.VITE_WORKSHOP_NAME': '"Taller Norte"',
    'import.meta.env.VITE_PUBLIC_URL': '"https://taller.example"',
  },
  build: {
    outDir: '../dist-demo', emptyOutDir: true, assetsInlineLimit: 1e8, modulePreload: false,
    rolldownOptions: { input: `${import.meta.dirname}/app.html`, output: { codeSplitting: false } },
  },
  plugins: [react(), {
    name: 'todo-en-un-archivo',
    enforce: 'post',
    generateBundle(_, bundle) {
      const html = Object.values(bundle).find((f) => f.fileName.endsWith('.html'))
      if (html?.type !== 'asset') return
      let page = String(html.source).replace(/<script[^>]*><\/script>|<link rel="stylesheet"[^>]*>/g, '')
      for (const [key, f] of Object.entries(bundle)) {
        if (f.type === 'chunk') page = page.replace('</body>', () => `<script type="module">${f.code.replace(/__VITE_PRELOAD__\w*/g, 'void 0').replace(/<\/script/g, '<\\/script')}</script></body>`)
        else if (f.fileName.endsWith('.css')) page = page.replace('</head>', () => `<style>${f.source}</style></head>`)
        if (f !== html) delete bundle[key]
      }
      html.source = page
    },
  }],
})
