import { Router } from "express";
import { body, param } from "express-validator";
import * as controller from "../controllers/devices.controller.js";
import validate from "../middlewares/validate.js";

const router = Router();

router.post(
  "/",
  [
    body("name").notEmpty().withMessage("Nome é obrigatório"),
    body("mac").notEmpty().withMessage("MAC é obrigatório"),
  ],
  validate,
  controller.create
);

router.get("/", controller.list);

router.patch(
  "/:id/status",
  [param("id").isInt().withMessage("ID inválido")],
  validate,
  controller.updateStatus
);

export default router;
