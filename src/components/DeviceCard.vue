<template>
  <div class="card">
    <div class="card-header">
      <h3 class="card-title">{{ device.name }}</h3>
      <span class="card-badge">{{ device.status }}</span>
    </div>

    <div class="card-body">
      <p><strong>MAC:</strong> {{ device.mac }}</p>
    </div>

    <div class="actions">
      <button class="btn outline" @click="$emit('toggle', device.id)">Alternar</button>
      <button class="btn" @click="$router.push('/devices/edit/' + device.id)">Editar</button>
    </div>
  </div>
</template>

<script>
export default { props: { device: Object } };
</script>

<style scoped>
.card {
  padding: 16px;
  border-radius: 12px;
  background: #ffffff;
  color: #111827;
  margin-bottom: 16px;
  border: 1px solid #e6e9ef;
  box-shadow: 0 6px 18px rgba(16,24,40,0.04);
  text-align: left;
}
.card-header { display:flex; align-items:center; justify-content:space-between; gap:12px; }
.card-title { margin:0; font-size:18px; font-weight:700; color:#0f172a; }
.card-badge { background:#f1f5f9; color:#0f172a; padding:6px 10px; border-radius:999px; font-size:12px; font-weight:600; }
.card-body { margin-top:10px; color:#374151; }
.actions { display:flex; justify-content:flex-end; gap:10px; margin-top:12px; }
.btn { padding:8px 12px; border-radius:8px; background:#2563eb; color:white; border:none; cursor:pointer; font-weight:600; }
.btn.outline { background:transparent; color:#111827; border:1px solid #e6e9ef; }

@media (prefers-color-scheme: dark) {
  .card { background: #0b1220; color: #e6eef8; border-color: rgba(255,255,255,0.04); }
  .card-title, .card-body { color: #e6eef8; }
  .card-badge { background: rgba(255,255,255,0.06); color: #e6eef8; }
  .btn.outline { color: #e6eef8; border-color: rgba(255,255,255,0.06); }
}
</style>
