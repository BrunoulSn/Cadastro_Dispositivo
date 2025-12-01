import http from "http";
import app from "./app.js";
import { sequelize } from "./database.js";
import { setupWebsocket } from "./websocket.js";

const server = http.createServer(app);

setupWebsocket(server);

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log("DB conectado com sucesso!");

    server.listen(PORT, () => console.log(`API rodando na porta ${PORT}`));
  } catch (err) {
    console.error("Erro ao iniciar servidor:", err);
  }
})();
