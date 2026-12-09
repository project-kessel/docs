import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightOpenAPI, { openAPISidebarGroups } from 'starlight-openapi'
import tailwindcss from "@tailwindcss/vite";
import mermaid from 'astro-mermaid';

export const PUBLIC_BASE_URL = 'https://github.com/project-kessel/docs/edit/main/';

// Import config overlay functions with fallback for when file doesn't exist
let applyTopLevelOverlay, applyStarlightOverlay;
try {
  const overlay = await import("./config-overlay.mjs");
  applyTopLevelOverlay = overlay.applyTopLevelOverlay || ((config) => config);
  applyStarlightOverlay = overlay.applyStarlightOverlay || ((config) => config);
} catch {
  // Default no-op functions if config-overlay.mjs doesn't exist
  applyTopLevelOverlay = (config) => config;
  applyStarlightOverlay = (config) => config;
}

// Define base Starlight configuration
const baseStarlightConfig = {
  title: "Kessel",
  social: [
    { icon: 'github', label: 'GitHub', href: 'https://github.com/project-kessel' },
  ],
  editLink: {
    // This enables the "edit" link on the bottom of each page which directly links to contribute
    baseUrl: PUBLIC_BASE_URL,
  },
  plugins: [
    starlightOpenAPI([
      {
        base: 'building-with-kessel/reference/http-api',
        // Update this commit SHA when refreshing the Inventory API reference.
        schema: 'https://raw.githubusercontent.com/project-kessel/inventory-api/7631a102b12e350eec057203fd9aa0f101a0d705/openapi.yaml',
        sidebar: {
          label: "🚧 HTTP API",
        }
      },
    ]),
  ],
  sidebar: [
    {
      label: "Start Here",
      items: [
        "start-here/getting-started",
        "start-here/understanding-kessel",
        "start-here/add-kessel-to-app",
        "start-here/roadmap",
      ],
    },
    {
      label: "Building with Kessel",
      items: [
        {
          label: "How To",
          collapsed: true,
          items: [
            { autogenerate: { directory: 'building-with-kessel/how-to' } },
          ]
        },
        {
          label: "Concepts",
          collapsed: true,
          items: [
            { autogenerate: { directory: 'building-with-kessel/concepts' } },
          ],
        },
        {
          label: "Reference",
          collapsed: true,
          items: [
            'building-with-kessel/reference/error-codes',
            'building-with-kessel/reference/sdks',
            'building-with-kessel/reference/configuration',
            'building-with-kessel/reference/schema',
            'building-with-kessel/reference/glossary',
            {
              label: "gRPC API",
              link: "https://buf.build/project-kessel/inventory-api/docs/main:kessel.inventory.v1beta2",
              attrs: { target: '_blank' }
            },
            ...openAPISidebarGroups,
          ]
        },
        {
          label: "Archive",
          badge: "Outdated",
          collapsed: true,
          items: [
            'building-with-kessel/archive/inventory-api',
          ]
        },
      ]
    },
    {
      label: "Running Kessel",
      collapsed: true,
      items: [
        'running-kessel/architecture',
        {
          label: "Monitoring Kessel",
          collapsed: true,
          items: [
            { autogenerate: { directory: 'running-kessel/monitoring-kessel' } },
          ]
        }
      ]
    },
    {
      label: "Contributing",
      collapsed: true,
      items: [
        'contributing/documentation',
        'contributing/client-libraries',
        {
          label: "Client API Reference",
          collapsed: true,
          items: [
            { autogenerate: { directory: 'contributing/client-api' } },
          ]
        }
      ]
    },
    "for-red-hatters",
  ],
  components: {
    // Overridden to template out client package descriptions based on frontmatter.
    // Otherwise this is the default MarkdownContent component.
    MarkdownContent: './src/components/MarkdownContent.astro',
  },
  routeMiddleware: './src/middleware/client-package-toc.ts',
  customCss: ["./src/styles/global.css"],
};

// Apply Starlight overlay to the Starlight configuration
const starlightConfig = applyStarlightOverlay(baseStarlightConfig);

// Define base top-level Astro configuration
const baseConfig = {
  site: "https://project-kessel.github.io",
  base: "docs",
  integrations: [
    starlight(starlightConfig),
    mermaid({
      theme: 'default',
      autoTheme: true
    })
  ],
  vite: {
    plugins: [tailwindcss()],
  },
};

// Apply top-level overlay and export the final config
export default defineConfig(applyTopLevelOverlay(baseConfig));
