import { createRouter, createWebHistory } from "vue-router";

import DevicesView from "../pages/DevicesView.vue";
import CreateDeviceView from "../pages/CreateDeviceView.vue";
import EditDeviceView from "../pages/EditDeviceView.vue";

const routes = [
  { path: "/", redirect: "/devices" },
  { path: "/devices", name: "devices", component: DevicesView },
  { path: "/devices/new", name: "devices-new", component: CreateDeviceView },
  { path: "/devices/edit/:id", name: "devices-edit", component: EditDeviceView, props: true },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
