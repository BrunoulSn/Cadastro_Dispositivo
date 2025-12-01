import request from "supertest";
import app from "../../src/app.js";
import { sequelize } from "../../src/database.js";

beforeAll(async () => {
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

describe("Device API Integration Tests", () => {
  test("POST /api/devices should create a device", async () => {
    const res = await request(app)
      .post("/api/devices")
      .send({ name: "Test", mac: "00:11:22:33:44:55" });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
  });

  test("GET /api/devices should list devices", async () => {
    const res = await request(app).get("/api/devices");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("PATCH /api/devices/:id/status should toggle status", async () => {
    const res = await request(app).patch("/api/devices/1/status");

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("status");
  });
});
