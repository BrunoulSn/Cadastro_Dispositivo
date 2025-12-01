<template>
  <h1>Dispositivos</h1>

  <DeviceCard
    v-for="d in devices"
    :key="d.id"
    :device="d"
    @toggle="toggle"
  />
</template>

<script>
import deviceService from "../services/deviceService";
import DeviceCard from "../components/DeviceCard.vue";
import socket from "../services/socket";

export default {
  components: { DeviceCard },
  data() {
    return { devices: [] };
  },
  async created() {
    this.devices = await deviceService.getAll();

    socket.on("device-updated", async () => {
      this.devices = await deviceService.getAll();
    });
  },
  methods: {
    async toggle(id) {
      await deviceService.toggleStatus(id);
      this.devices = await deviceService.getAll();
    },
  },
};
</script>
