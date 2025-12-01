<script setup>
import Navbar from "./components/Navbar.vue";
</script>

<template>
  <div class="app">
    <Navbar />

    <main class="page-container">
      <div class="page-content">
        <transition name="fade" mode="out-in" appear>
          <router-view />
        </transition>
      </div>
    </main>
  </div>
</template>

<style>
/* -------------------- */
/* 🎨 Tema & Globais   */
/* -------------------- */
:root {
  --bg-dark: #1e1f22;
  --bg-light: #2a2c31;
  --surface: #2f3238;
  --text: #f3f4f6;
  --text-muted: #b4b4b4;
  --primary: #6366f1;
  --primary-hover: #4f51d8;
  --radius: 12px;
  --shadow: 0 2px 7px rgba(0, 0, 0, 0.35);
  font-family: "Inter", sans-serif;
}

body, html {
  margin: 0;
  padding: 0;
  background: var(--bg-dark);
  color: var(--text);
  height: 100%;
}

/* -------------------- */
/* 🧱 Estrutura geral   */
/* -------------------- */
.app {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.page-container {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

.page-content {
  background: var(--surface);
  padding: 30px;
  border-radius: var(--radius);
  max-width: 1200px;
  margin: 0 auto;
  box-shadow: var(--shadow);
  min-height: calc(100vh - 120px);
}

/* -------------------- */
/* ✨ Animações         */
/* -------------------- */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
