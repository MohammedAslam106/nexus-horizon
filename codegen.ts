import type { CodegenConfig } from '@graphql-codegen/cli';
import dotenv from 'dotenv'

dotenv.config({
  path:'.env'
})

// console.log(3,process.env.X_HASURA_ADMIN_SECRET)

const config: CodegenConfig = {
  overwrite: true,
  schema: [
    {
      'https://positive-falcon-17.hasura.app/v1/graphql': {
        headers: {
          'x-hasura-admin-secret': process.env.X_HASURA_ADMIN_SECRET!,
        },
      },
    },
  ],
  documents: 'src/**/*.{tsx,ts,gql,graphql}',
  generates: {
    'src/graphql/': {
      preset: 'client',
      plugins: [],
    },
    './graphql.schema.json': {
      plugins: ['introspection'],
    },
  },
};

export default config;
