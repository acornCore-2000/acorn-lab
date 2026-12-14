
import { createServer } from "http";
import app from "./server.js";
import { initializeSocket } from "./socket/index.js";

const server = createServer(app);

initializeSocket(server);

const port = process.env.PORT || 5000;

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
