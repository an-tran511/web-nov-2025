import { defineConfig } from '@hey-api/openapi-ts';

export default defineConfig({
  input: '../erp-api/apps/http-server/openapi.json',
  output: {
    format: 'biome',
    lint: 'biome',
    path: 'src/.gen',
  },
  plugins: [
    '@hey-api/schemas',
    '@hey-api/client-fetch',
    {
      dates: true,
      bigint: true, 
      name: '@hey-api/transformers',
    },
    {
      enums: 'javascript',
      name: '@hey-api/typescript',
    },
    {
      name: '@hey-api/sdk',
      transformer: true,
      validator: {
        request: 'valibot',
        response: false,
      },
    },
    '@tanstack/react-query',    
  ],
});