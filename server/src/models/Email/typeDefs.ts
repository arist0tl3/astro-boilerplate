import { gql } from 'graphql-tag';

const typeDefs = gql`
  input CollectEmailInput { email: String! }
  type CollectEmailResponse { success: Boolean!, error: String }

  extend type Mutation {
    collectEmail(input: CollectEmailInput!): CollectEmailResponse!
  }
`;

export default typeDefs;


