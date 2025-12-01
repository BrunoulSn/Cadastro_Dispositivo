<template>
  <nav class="nav">
    <div class="brand">
      <h2>Device Manager</h2>
    </div>
    <div class="links">
      <router-link to="/devices" class="link">Dispositivos</router-link>
      <router-link to="/devices/new" class="link primary">Novo</router-link>
    </div>
  </nav>
</template>

<style scoped>
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px;
  background: linear-gradient(90deg,#111827,#0b1220);
  color: white;
  border-radius: 8px;
  margin-bottom: 18px;
}
.brand h2 { margin:0; font-size:18px; }
.links { display:flex; gap:12px; align-items:center; }
.link { padding:8px 12px; border-radius:8px; text-decoration:none; color:rgba(255,255,255,0.9); background:transparent; border:1px solid transparent; font-weight:600; }
.link:hover { opacity:0.95; }
.link.primary { background:#2563eb; color:white; box-shadow: 0 6px 18px rgba(37,99,235,0.12); }

@media (prefers-color-scheme: light) {
  .nav { background: linear-gradient(90deg,#ffffff,#f8fafc); color:#0f172a; }
  .link { color:#0f172a; }
  .link.primary { background:#2563eb; color:white; }
}
</style>
