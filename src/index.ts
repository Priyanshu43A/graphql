import express, { type Request, type Response } from "express";
import env from "dotenv";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";

const app = express();
const PORT = Number(process.env.PORT) || 8000;
env.config();
app.use(express.json());

//create graphql server
const gqlserver = new ApolloServer({
  typeDefs: `#graphql
      type Query {
        health: String!,
        say(name: String): String!
      }
    `,
  resolvers: {
    Query: {
      health: () => "ok",
      say: (_, { name }: { name: String }) => `Hello ${name}, How are you?`,
    },
  },
});

//start the gql server
await gqlserver.start();

//expose graphql server
app.use("/gql", expressMiddleware(gqlserver));

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({ message: "welcome to graphql backend" });
});

app.listen(PORT, () => {
  console.log(`server is running on PORT ${PORT}`);
});

//initServer();
