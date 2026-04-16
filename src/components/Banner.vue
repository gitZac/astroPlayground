<template>
  <div>
    A vuew component {{ test }}
    <button @click="generateData" class="button">Generate data</button>
    <div>
      {{ banner.data }}
      {{ banner.generateText }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useBanner } from "./../composables/useBanner";

const props = defineProps({
  test: {
    type: String,
    default: "",
  },
});

const banner = useBanner();

const generateData = () => {
  banner.generateData();
};
</script>
