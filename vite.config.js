import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import App from './src/App.jsx'

// Keep React fast refresh in development. The public page only needs HTML and CSS.
export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    {
      name: 'render-portfolio',
      transformIndexHtml(html) {
        const content = command === 'build'
          ? renderToStaticMarkup(createElement(App))
          : '<script type="module" src="/src/main.jsx"></script>'
        return html.replace('<!--portfolio-->', () => content)
      },
    },
  ],
}))
