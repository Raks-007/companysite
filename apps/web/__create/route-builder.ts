import { Hono } from 'hono';
import type { Handler } from 'hono/types';
import updatedFetch from '../src/__create/fetch';

const API_BASENAME = '/api';
const api = new Hono();

if (globalThis.fetch) {
  globalThis.fetch = updatedFetch;
}

// Helper function to transform file path to Hono route path
function getHonoPath(filePath: string): string {
  // Strip the base directory and file name (e.g., "../src/app/api/users/[id]/route.js" -> "users/[id]")
  let relativePath = filePath
    .replace('../src/app/api/', '')
    .replace(/\/route\.[jt]s$/, '')
    .replace(/^route\.[jt]s$/, '');

  if (!relativePath || relativePath === filePath) {
    return '/'; // Root API route
  }

  const parts = relativePath.split('/').filter(Boolean);
  const transformedParts = parts.map((segment) => {
    const match = segment.match(/^\[(\.{3})?([^\]]+)\]$/);
    if (match) {
      const [_, dots, param] = match;
      return dots === '...' ? `:${param}{.+}` : `:${param}`;
    }
    return segment;
  });

  return '/' + transformedParts.join('/');
}

// Import and register all routes using Vite's bundler-friendly glob
async function registerRoutes() {
  api.routes = [];

  // This tells Vite to bundle all route.js/route.ts files automatically during the build
  // No need for fs.readdir!
  const routeModules = import.meta.glob('../src/app/api/**/route.{js,ts}');
  
  const routeFiles = Object.keys(routeModules).sort((a, b) => b.length - a.length);

  for (const routeFile of routeFiles) {
    try {
      // Dynamically import the bundled module
      const route: any = await routeModules[routeFile]();
      const honoPath = getHonoPath(routeFile);
      const methods = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'];

      for (const method of methods) {
        if (route[method]) {
          const handler: Handler = async (c) => {
            const params = c.req.param();
            return await route[method](c.req.raw, { params });
          };

          const methodLowercase = method.toLowerCase();
          switch (methodLowercase) {
            case 'get': api.get(honoPath, handler); break;
            case 'post': api.post(honoPath, handler); break;
            case 'put': api.put(honoPath, handler); break;
            case 'delete': api.delete(honoPath, handler); break;
            case 'patch': api.patch(honoPath, handler); break;
            default: console.warn(`Unsupported method: ${method}`); break;
          }
        }
      }
    } catch (error) {
      console.error(`Error registering route ${routeFile}:`, error);
    }
  }
}

// Initial route registration
await registerRoutes();

// Hot reload routes in development
if (import.meta.env.DEV) {
  if (import.meta.hot) {
    import.meta.hot.accept((newSelf) => {
      registerRoutes().catch((err) => {
        console.error('Error reloading routes:', err);
      });
    });
  }
}

export { api, API_BASENAME };