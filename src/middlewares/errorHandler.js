export function errorHandler(err, req, res, next) {
  console.error("ERROR:", err);
  return res.status(500).json({ error: "Erro interno no servidor" });
}
