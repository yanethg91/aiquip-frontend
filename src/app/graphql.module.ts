import { NgModule } from '@angular/core';
import { ApolloModule, APOLLO_NAMED_OPTIONS } from 'apollo-angular';
import { InMemoryCache } from '@apollo/client/core';
import { HttpLink } from 'apollo-angular/http';
import { environment } from '../environments/environment';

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
      link: httpLink.create({ uri: environment.url }),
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
      link: httpLink.create({ uri: environment.uom }),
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
      link: httpLink.create({ uri: environment.geolocation }),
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
      link: httpLink.create({ uri: environment.structure }),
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
