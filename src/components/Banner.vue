<template>
  <div>
    A vuew component {{ test }}
    <button @click="generateData" class="button">Generate data</button>
    <div>
      {{ data }}

      {{ generateText }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
const props = defineProps({
  test: {
    type: String,
    default: "",
  },
});

const data = ref(null);
const generateText = computed(() => {
  return props.test + " whoaaa";
});

const generateData = () => {
  console.log("hello");
  data.value = {
    blah: "blah",
  };
};
</script>
