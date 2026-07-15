import {createSchema} from "graphql-yoga";
import {resolvers} from "../resolvers/index.js"
 
import type { Context } from "../../context/index.js";
  
export const schema = createSchema<Context>({
     typeDefs: /* GraphQL */`
      type User {
      id : Int!
      name :String!
      email : String!
      }

      type AuthPayload{
      message:String!
      token:String!
      }

      type Query {
      me: User!
      }

      type Mutation {
       signup(
       name:String!
       email:String!
       password :String!
       ): AuthPayload!

       signin(email:String! 
       password: String!) : AuthPayload!
      }
     `,
      resolvers
})