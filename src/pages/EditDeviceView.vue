<template>
  <h1>Editar Dispositivo</h1>
  <DeviceForm :modelValue="device" @submit="update" />
</template>

<script>
import deviceService from "../services/deviceService";
import DeviceForm from "../components/DeviceForm.vue";

export default {
  components: { DeviceForm },
  data() {
    return { device: {} };
  },
  async created() {
    const id = this.$route.params.id;
    this.device = await deviceService.getById(id);
  },
  methods: {
    async update(device) {
      const id = this.$route.params.id;
      await deviceService.update(id, device);
      this.$router.push("/devices");
    },
  },
};
</script>
