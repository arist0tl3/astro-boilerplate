import { gql } from 'graphql-tag';
import { GraphQLDateTime } from 'graphql-scalars';

// Placeholder for future modules

const ScalarResolvers = {
  DateTime: GraphQLDateTime,
};

const ScalarTypeDefs = gql`
  scalar DateTime
`;

const schema = [
  {
    resolvers: ScalarResolvers,
    typeDefs: ScalarTypeDefs,
  },
  // Future feature modules will be added here
];

export default schema;
