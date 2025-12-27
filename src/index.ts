import { Elysia } from "elysia"

const app = new Elysia().get("/", () => ({ hello: "Bun 👋" }))

export default app
