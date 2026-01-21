<template>
  <UPage>
    <UPageHero title="Youtube Music" />
    <UPageSection title="Download">
      <UInput v-model="value" type="text" placeholder="URL">
        <template v-if="value?.length" #trailing>
          <UButton
            color="neutral"
            variant="link"
            size="sm"
            icon="i-lucide-download"
            aria-label="Download"
            @click="getInfo(value)"
          />
        </template>
      </UInput>
      <UPageCard :title="musicTitle">
        <template #leading>
          <img :src="musicThumbnail" alt="image" />
        </template>
        <template #description>
          <pre>{{ musicDescription }}</pre>
        </template>
        <template #footer>
          <p class="text-highlited">{{ musicLength }} <em>seconds</em></p>
          <p class="text-highlited">{{ musicViews }} <em>views</em></p>
          <p class="text-highlited">{{ musicLikes }} <em>likes</em></p>
        </template>
        <template #default>
          <strong class="text-green-400">
            {{ musicAuthor }}
          </strong>
          <UButton label="Download" @click="downloadAudio(value)" />
        </template>
      </UPageCard>
    </UPageSection>
  </UPage>
</template>

<script lang="ts" setup>
const value = ref("");
const music = ref({});
const musicTitle = ref("None");
const musicAuthor = ref("None");
const musicDescription = ref("None");
const musicLength = ref("None");
const musicViews = ref("None");
const musicLikes = ref("None");
const musicThumbnail = ref("");
async function getInfo(url) {
  const {
    data: data,
    pending,
    error,
  } = await useFetch("/api/music", {
    query: { url: url },
  });
  music.value = data.value?.music;
  musicTitle.value = music.value.videoDetails.title;
  musicAuthor.value = music.value?.videoDetails.author.name;
  musicDescription.value = music.value?.videoDetails.description;
  musicLength.value = music.value?.videoDetails.lengthSeconds;
  musicViews.value = music.value?.videoDetails.viewCount;
  musicLikes.value = music.value?.videoDetails.likeCount;
  musicThumbnail.value =
    music.value?.videoDetails.thumbnails[
      parseInt(music.value?.videoDetails.thumbnails.length - 1)
    ].url;
}
async function downloadAudio(url) {
  const {
    data: blob,
    pending,
    error,
  } = await useFetch("/api/audio", {
    query: { url: url },
  });
  const urlFile = window.URL.createObjectURL(
    new Blob([blob.value], { type: "mp3" }),
  );
  const a = document.createElement("a");
  a.href = urlFile;
  a.download = musicTitle.value + ".mp3";
  a.click();
  URL.revokeObjectURL(urlFile);
}
</script>

<style></style>
