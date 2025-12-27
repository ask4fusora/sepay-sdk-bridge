import { openapi } from "@elysiajs/openapi"
import { Elysia } from "elysia"

const elysia = new Elysia({
  normalize: true,
  aot: true,
  precompile: true,
}).use(
  openapi({
    path: "/openapi",
  }),
)

const app = elysia.get("/", () => ({
  hello: "Bun 👋",
}))

export default app
