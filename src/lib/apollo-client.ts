// lib/apollo-client.ts
import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

const client = new ApolloClient({
    link: new HttpLink({
        uri: process.env.NEXT_PUBLIC_HASURA_GRAPHQL_URL!, // or directly paste URL here
        headers: {
            'x-hasura-admin-secret': process.env.X_HASURA_ADMIN_SECRET!,
        },
    }),
    cache: new InMemoryCache(),
});

export default client;
