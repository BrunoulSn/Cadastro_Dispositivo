<template>
  <h1>Novo Dispositivo</h1>
  <DeviceForm :modelValue="device" @submit="save" />
</template>

<script>
import deviceService from "../services/deviceService";
import DeviceForm from "../components/DeviceForm.vue";

export default {
  components: { DeviceForm },
  data() {
    return { device: { name: "", mac: "" } };
  },
  methods: {
    async save(device) {
      await deviceService.create(device);
      this.$router.push("/devices");
    },
  },
};
</script>
