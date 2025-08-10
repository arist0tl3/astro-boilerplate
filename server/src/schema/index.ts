import { gql } from 'graphql-tag';
import { GraphQLDateTime } from 'graphql-scalars';
import EmailResolvers from '../models/Email/resolvers';
import EmailTypeDefs from '../models/Email/typeDefs';

// Placeholder for future modules

const ScalarResolvers = {
  DateTime: GraphQLDateTime,
};

const ScalarTypeDefs = gql`
  scalar DateTime
  type Mutation { _empty: String }
  type Query { _empty: String }
`;

const schema = [
  {
    resolvers: ScalarResolvers,
    typeDefs: ScalarTypeDefs,
  },
  {
    resolvers: EmailResolvers,
    typeDefs: EmailTypeDefs,
  },
];

export default schema;
