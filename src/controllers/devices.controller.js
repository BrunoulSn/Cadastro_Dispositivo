import { createDevice, listDevices, toggleStatus } from "../services/devices.service.js";
import { getIO } from "../websocket.js";

export const create = async (req, res) => {
  try {
    const device = await createDevice(req.body);

    const io = getIO();
    if (io && typeof io.emit === "function") {
      io.emit("device:created", device);
    }

    return res.status(201).json(device);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};


export const list = async (req, res) => {
  const devices = await listDevices();
  res.json(devices);
};

export const updateStatus = async (req, res) => {
  try {
    const device = await toggleStatus(req.params.id);

    const io = getIO();
    if (io && typeof io.emit === "function") {
      io.emit("device:status", device);
    }

    res.json(device);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
