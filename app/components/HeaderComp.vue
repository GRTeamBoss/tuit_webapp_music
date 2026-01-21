<template>
  <UHeader title="TUIT Music">
    <UNavigationMenu :items="items" variant="pill" />
    <template #right>
      <UColorModeSwitch />
    </template>
    <template #body>
      <UNavigationMenu
        orientation="vertical"
        tooltip
        :items="items"
        variant="pill"
      />
    </template>
  </UHeader>
</template>

<script lang="ts" setup>
import type { NavigationMenuItem } from "@nuxt/ui";

const items: NavigationMenuItem[] = ref<NavigationMenuItem[][]>([
  [
    {
      label: "Links",
      type: "label",
    },
    {
      label: "Music",
      to: "/music",
    },
  ],
]);
</script>

<style></style>
