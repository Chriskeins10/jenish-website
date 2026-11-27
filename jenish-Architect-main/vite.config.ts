import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, Plugin} from 'vite';

function apiInquiryPlugin(): Plugin {
  return {
    name: 'api-inquiry-plugin',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url === '/api/contact' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => {
            body += chunk;
          });
          req.on('end', () => {
            try {
              const data = JSON.parse(body || '{}');
              if (!data.name || !data.email || !data.phone) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({
                  success: false,
                  error: 'Name, phone number, and email address are required fields.'
                }));
                return;
              }

              const referenceId = `JAC-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
              const responsePayload = {
                success: true,
                referenceId,
                timestamp: new Date().toISOString(),
                message: 'Your project inquiry has been received. Our senior architectural and engineering team will review your specifications and contact you within 24 business hours.',
                receivedData: {
                  name: data.name,
                  email: data.email,
                  phone: data.phone,
                  projectType: data.projectType || 'General Architecture',
                  location: data.location || 'Not specified',
                  budget: data.budget || 'To be discussed',
                  timeline: data.timeline || 'Immediate'
                }
              };

              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(responsePayload));
            } catch {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: 'Invalid JSON request payload.' }));
            }
          });
          return;
        }

        if (req.url === '/api/health' && req.method === 'GET') {
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ status: 'healthy', service: 'Jenish Architecture & Construction API' }));
          return;
        }

        next();
      });
    }
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), apiInquiryPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

