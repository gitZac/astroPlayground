<template>
  <button>This is a static {{ buttonColor }} button</button>
</template>

<script setup>
const props = defineProps({
  buttonColor: {
    type: String,
    default: "red",
  },
});
console.log("button Rendering in SSR mode by default");
</script>
