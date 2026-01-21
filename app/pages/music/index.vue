<template>
  <UPage>
    <UPageHero
      title="Music"
      description="You might find in this page items from Youtube Music"
    />
    <UPageSection class="text-center">
      <UNavigationMenu :items="items" class="mx-auto" />
    </UPageSection>
  </UPage>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const items: NavigationMenuItem[] = ref<NavigationMenuItem[][]>([
  [
    {
      label: "Links",
      type: "label",
    },
    {
      label: "Youtube Music",
      to: "/music/youtube/",
      target: "_blank",
    },
  ],
]);
</script>
