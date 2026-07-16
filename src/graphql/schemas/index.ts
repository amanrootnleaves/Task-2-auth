import {createSchema} from "graphql-yoga";
import {resolvers} from "../resolvers/index.js"
 
import type { Context } from "../../context/index.js";
  
export const schema = createSchema<Context>({
     typeDefs: /* GraphQL */`
      type User {
      id : Int!
      name :String!
      email : String!
      vehicles: [Vehicle!]!
      }

      type AuthPayload{
      message:String!
      token:String!
      }

      type Vehicle{
      id:Int!
      vehicleName: String!
      vehicleNumber: String!
      vehicleType: String!
      ownerId: Int!
      }

      type Query {
      me: User!
      myVehicles : [Vehicle!]!
      vehicleById(id: Int!): Vehicle!
      }

      type Mutation {
       signup(
       name:String!
       email:String!
       password :String!
       ): AuthPayload!

       signin(email:String! 
       password: String!) : AuthPayload!

       createVehicle(vehicleName:String! 
      vehicleNumber : String!
      vehicleType: String!
      ): Vehicle!

      updateVehicle(id:Int!
      vehicleName:String
      vehicleNumber : String
      vehicleType: String
      ): Vehicle!

      deleteVehicle(id:Int!):String!

      }
     `,
      resolvers
})