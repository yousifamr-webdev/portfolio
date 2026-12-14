import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: isSsrBuild
    ? undefined
    : {
        rolldownOptions: {
          output: {
            codeSplitting: {
              groups: [
                {
                  name: 'vendor-react',
                  test: /node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom)[\\/]/,
                  priority: 20,
                },
                {
                  name: 'vendor-motion',
                  test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/,
                  priority: 15,
                },
              ],
            },
          },
        },
      },
}))
