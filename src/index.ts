import "dotenv/config"
import { createServer } from "node:http";
import { createYoga } from "graphql-yoga";
import {schema} from "./graphql/schemas/index.js"
import {context} from "./context/index.js"

const yoga = createYoga({
schema,
context,
 maskedErrors: false,
});

const server = createServer(yoga)
const PORT = process.env.PORT

server.listen(PORT,()=>{
    console.log(` Server running on http://localhost:${PORT}/graphql`)
})

