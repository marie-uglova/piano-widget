<script setup lang="ts">
defineProps<{
  pianoKeys: Array<{ note: string; type: string; label: string }>;
  showLabels: boolean;
  activeKey: string | null;
}>();

defineEmits<{
  (e: "key-click", note: string): void;
}>();
</script>

<template>
  <div class="piano-day__tool">
    <img src="/images/pianoday/piano.webp" alt="" />
    <div class="piano-day__keys">
      <button
          v-for="key in pianoKeys"
          :key="key.note"
          class="piano-day__key"
          :class="{
            _white: key.type === 'white',
            _black: key.type === 'black',
            '_shown': showLabels,
            '_active': activeKey === key.note
          }"
          :data-key="key.note"
          @click="$emit('key-click', key.note)"
      >
        <span v-if="key.label">{{ key.label }}</span>
        <span v-else></span>
      </button>
    </div>
  </div>
</template>
