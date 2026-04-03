<script setup lang="ts">
import {ref, watch, onMounted} from "vue";

interface Props {
  value?: number;
  min?: number;
  max?: number;
  step?: number | string;
}

const props = withDefaults(defineProps<Props>(), {
  value: 0.3,
  min: 0,
  max: 1,
  step: "any",
});

const emit = defineEmits<{
  (e: "update:value", value: number): void;
  (e: "input", value: number): void;
}>();

const rangeInput = ref<HTMLInputElement | null>(null);
const modelValue = ref(props.value);

const updateBackground = (value: number) => {
  if (!rangeInput.value) return;

  const percent = ((value - props.min) / (props.max - props.min)) * 100;
  rangeInput.value.style.backgroundSize = `${percent}% 100%`;
};

const onInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const value = parseFloat(target.value);
  modelValue.value = value;
  updateBackground(value);
  emit("input", value);
  emit("update:value", value);
};

watch(
    () => props.value,
    (newValue) => {
      if (newValue !== undefined && newValue !== modelValue.value) {
        modelValue.value = newValue;
        updateBackground(newValue);
      }
    }
);

onMounted(() => {
  updateBackground(modelValue.value);
});
</script>

<template>
  <label class="piano-day__range">
    <input
        ref="rangeInput"
        type="range"
        :min="min"
        :max="max"
        :value="modelValue"
        :step="step"
        @input="onInput"
    />
  </label>
</template>
