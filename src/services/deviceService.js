import { api } from "./api";

export default {
  async getAll() {
    const { data } = await api.get("/devices");
    return data;
  },

  async create(device) {
    // If an image File/Blob is present, send multipart/form-data
    if (device && (device.image instanceof File || device.image instanceof Blob)) {
      const form = new FormData();
      form.append("name", device.name || "");
      form.append("mac", device.mac || "");
      if (device.model) form.append("model", device.model);
      if (device.location) form.append("location", device.location);
      if (device.status) form.append("status", device.status);
      if (device.notes) form.append("notes", device.notes);
      if (device.tags && Array.isArray(device.tags)) {
        device.tags.forEach((t) => form.append("tags[]", t));
      }
      form.append("image", device.image);
      const { data } = await api.post("/devices", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return data;
    }

    const { data } = await api.post("/devices", device);
    return data;
  },

  async update(id, device) {
    const { data } = await api.put(`/devices/${id}`, device);
    return data;
  },

  async toggleStatus(id) {
    const { data } = await api.patch(`/devices/${id}/status`);
    return data;
  },

  async getById(id) {
    const { data } = await api.get(`/devices/${id}`);
    return data;
  },
};
