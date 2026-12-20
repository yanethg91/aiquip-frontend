import { NgModule } from '@angular/core';
import { InMemoryCache } from '@apollo/client/core';
import { APOLLO_NAMED_OPTIONS, ApolloModule } from 'apollo-angular';
import { HttpLink } from 'apollo-angular/http';
import createUploadLink from 'apollo-upload-client/createUploadLink.mjs';
import { setContext } from '@apollo/client/link/context';
import { environment } from '../environments/environment';

/**
 * AuthLink (RF-INF-16): adjunta el token JWT de la sesión activa a cada
 * operación GraphQL dirigida al backend aiQuip.
 */
const authLink = setContext(() => {
  const token = typeof localStorage !== 'undefined' ? localStorage.getItem('aiquip_token') : null;
  return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
});

const defaultValues = {
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'no-cache',
    },
    query: {
      fetchPolicy: 'no-cache',
    },
    cache: new InMemoryCache(),
  },
};

// const uri = ''; // <-- openDialog the URL of the GraphQL server here
export function createApollo(httpLink: HttpLink) {
  return {
    default: {
      defaultOptions: {
        watchQuery: {
          fetchPolicy: 'no-cache',
        },
        query: {
          fetchPolicy: 'no-cache',
        },
      },
      cache: new InMemoryCache(),
      link: authLink.concat(httpLink.create({ uri: environment.url })),
    },
    uom: {
      defaultOptions: {
        watchQuery: {
          fetchPolicy: 'no-cache',
        },
        query: {
          fetchPolicy: 'no-cache',
        },
      },
      cache: new InMemoryCache(),
      link: authLink.concat(httpLink.create({ uri: environment.uom })),
    },
    geolocation: {
      defaultOptions: {
        watchQuery: {
          fetchPolicy: 'no-cache',
        },
        query: {
          fetchPolicy: 'no-cache',
        },
      },
      cache: new InMemoryCache(),
      link: authLink.concat(httpLink.create({ uri: environment.geolocation })),
    },
    structure: {
      defaultOptions: {
        watchQuery: {
          fetchPolicy: 'no-cache',
        },
        query: {
          fetchPolicy: 'no-cache',
        },
      },
      cache: new InMemoryCache(),
      link: authLink.concat(httpLink.create({ uri: environment.structure })),
    },
    storage: {
      defaultOptions: {
        watchQuery: {
          fetchPolicy: 'no-cache',
        },
        query: {
          fetchPolicy: 'no-cache',
        },
      },
      link: authLink.concat(createUploadLink({ uri: environment.MINIO_API }) as any),
      cache: new InMemoryCache(),
    },
  };
}

@NgModule({
  exports: [ApolloModule],
  providers: [
    {
      provide: APOLLO_NAMED_OPTIONS,
      useFactory: createApollo,
      deps: [HttpLink],
    },
  ],
})
export class GraphQLModule {}
