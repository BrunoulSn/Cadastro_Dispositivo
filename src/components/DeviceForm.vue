<template>
  <form class="device-form" @submit.prevent="submit" novalidate>
    <header class="form-header">
      <h2>Dispositivo</h2>
      <p class="muted">Preencha apenas o nome e o MAC conforme o backend.</p>
    </header>

    <div class="fields">
      <div class="field">
        <label for="name">Nome</label>
        <input id="name" v-model="local.name" type="text" required placeholder="Ex: Sensor de Porta" />
        <small v-if="errors.name" class="error">{{ errors.name }}</small>
      </div>

      <div class="field">
        <label for="mac">MAC</label>
        <input id="mac" v-model="local.mac" type="text" required placeholder="AA:BB:CC:DD:EE:FF" />
        <small v-if="errors.mac" class="error">{{ errors.mac }}</small>
      </div>
    </div>

    <footer class="form-actions">
      <button type="button" class="btn ghost" @click="$emit('cancel')">Cancelar</button>
      <button type="submit" class="btn primary">Salvar</button>
    </footer>
  </form>
</template>

<script>
export default {
  props: { modelValue: { type: Object, default: () => ({}) } },
  emits: ["submit", "cancel"],
  data() {
    return {
      local: {
        name: "",
        mac: "",
        ...this.modelValue,
      },
      errors: {},
    };
  },
  methods: {
    submit() {
      this.errors = {};
      if (!this.local.name || this.local.name.trim().length < 2) {
        this.errors.name = "Nome deve ter ao menos 2 caracteres.";
      }
      if (!this.validMac(this.local.mac)) {
        this.errors.mac = "MAC inválido. Use formato AA:BB:CC:DD:EE:FF.";
      }

      if (Object.keys(this.errors).length) return;

      // Only send fields allowed by backend
      const payload = {
        name: this.local.name?.trim(),
        mac: this.local.mac?.trim(),
      };
      this.$emit("submit", payload);
    },
    validMac(mac) {
      if (!mac) return false;
      const re = /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/;
      return re.test(mac.trim());
    },
  },
};
</script>

<style scoped>
.device-form {
  background: #fff;
  padding: 18px;
  border-radius: 10px;
  box-shadow: 0 6px 18px rgba(16,24,40,0.06);
  max-width: 720px;
  margin: 0 auto;
  color: #0f172a;
}
.form-header h2 { margin:0 0 4px; font-size:16px; }
.muted { color:#6b7280; font-size:13px; margin:0 0 8px; }
.fields { display:flex; gap:12px; flex-wrap:wrap; }
.field { flex:1 1 300px; display:flex; flex-direction:column; }
label { font-weight:600; margin-bottom:6px; font-size:13px; }
input { padding:10px 12px; border:1px solid #e6e9ef; border-radius:8px; font-size:14px; }
input:focus { outline:none; border-color:#2563eb; box-shadow:0 0 0 4px rgba(37,99,235,0.06); }
.form-actions { display:flex; justify-content:flex-end; gap:10px; margin-top:14px; }
.btn { padding:9px 14px; border-radius:8px; font-weight:600; cursor:pointer; }
.btn.ghost { background:transparent; border:1px solid #e6e9ef; color:#374151; }
.btn.primary { background:#2563eb; color:#fff; border:1px solid #2563eb; }
.error { color:#ef4444; font-size:12px; margin-top:6px; }

@media (max-width:640px) { .fields { flex-direction:column; } .form-actions { flex-direction:column-reverse; } }
</style>
