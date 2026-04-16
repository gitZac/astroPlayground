import { ref, computed } from "vue";

export interface BannerData {
  text?: string;
}

export interface UseBannerOptions {
  initialText?: string;
}

export function useBanner(options: UseBannerOptions = {}) {
  const data = ref<BannerData | null>(null);

  const generateText = computed(() => {
    return (
      (options.initialText ?? "") + "this text is generated from computed "
    );
  });

  const generateData = () => {
    data.value = {
      text: "You won't see this unless reactivity is forced from the client directive",
    };
  };

  const resetData = () => {
    data.value = null;
  };

  return {
    data,
    generateText,
    generateData,
    resetData,
  };
}
