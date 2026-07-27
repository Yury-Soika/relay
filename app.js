#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

const { createServer } = require("http");
const next = require("next");

const dev = process.env.NODE_ENV !== "production";
const hostname = process.env.HOSTNAME || "localhost";
const port = process.env.PORT || 3000;
const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer(async (request, response) => {
    try {
      await handle(request, response);
    } catch (error) {
      console.error("Error handling", request.url, error);
      response.statusCode = 500;
      response.end("Internal server error");
    }
  })
    .once("error", (error) => {
      console.error(error);
      process.exit(1);
    })
    .listen(port, () => {
      console.log(`Relay ready on http://${hostname}:${port}`);
    });
});
