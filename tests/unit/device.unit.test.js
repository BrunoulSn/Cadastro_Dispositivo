import { createDevice } from "../../src/services/devices.service.js";
import { Device } from "../../src/models/device.model.js";
import { jest } from "@jest/globals";

describe("Device Creation Tests", () => {
  beforeEach(() => {
    Device.findOne = jest.fn();
    Device.create = jest.fn();
  });

  test("Should validate required fields", async () => {
    await expect(createDevice({})).rejects.toThrow("Name and mac are required");
  });

  test("Should prevent duplicate MAC", async () => {
    Device.findOne.mockResolvedValue({ id: 1, mac: "11:22:33" });
    await expect(createDevice({ name: "Device", mac: "11:22:33" })).rejects.toThrow("MAC already registered");
  });

  test("Should successfully create device", async () => {
    Device.findOne.mockResolvedValue(null);
    Device.create.mockResolvedValue({ id: 1, name: "Device", mac: "AA:BB:CC" });

    const device = await createDevice({ name: "Device", mac: "AA:BB:CC" });
    expect(device).toHaveProperty("id");
    expect(device.name).toBe("Device");
  });
});

