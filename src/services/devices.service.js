import { Device } from "../models/device.model.js";
import { emitEvent } from "../websocket.js";
import { sanitizeMac } from "../utils/sanitize.js";

export const createDevice = async (data) => {
  const { name, mac } = data;

  if (!name || !mac) {
    throw new Error("Name and mac are required");
  }

  const sanitizedMac = sanitizeMac(mac);

  const exists = await Device.findOne({ where: { mac: sanitizedMac } });
  if (exists) throw new Error("MAC already registered");

  const device = await Device.create({
    name,
    mac: sanitizedMac,
  });

  return device;
};


export const listDevices = async () => {
  return await Device.findAll();
};

export const toggleStatus = async (id) => {
  const device = await Device.findByPk(id);
  if (!device) throw new Error("Device not found");

  const newStatus = device.status === "ATIVO" ? "INATIVO" : "ATIVO";
  device.status = newStatus;

  await device.save();

    emitEvent("device:status", device);

  return device;
};
