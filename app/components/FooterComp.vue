<template>
  <UFooter>
    <template #left>
      <p class="text-muted text-sm">
        Copyright © {{ new Date().getFullYear() }}
      </p>
    </template>

    <UNavigationMenu :items="items" variant="link" />

    <template #right>
      <UButton
        icon="i-simple-icons-github"
        color="neutral"
        variant="ghost"
        to="https://github.com/GRTeamBoss/tuit_webapp_music"
        target="_blank"
        aria-label="GitHub"
      />
    </template>
  </UFooter>
</template>

<script lang="ts" setup>
import type { NavigationMenuItem } from "@nuxt/ui";

const items: NavigationMenuItem[] = [
  {
    label: "GitHub",
    to: "https://github.com/GRTeamBoss/tuit_webapp_archive",
    target: "_blank",
  },
];
</script>

<style></style>
