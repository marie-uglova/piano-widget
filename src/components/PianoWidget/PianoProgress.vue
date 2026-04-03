<script setup lang="ts">
defineProps<{
  notes: Array<{ id: number; label: string; success: boolean; error: boolean }>;
  currentIndex: number;
  gameActive: boolean;
  showLabels: boolean;
}>();
</script>

<template>
  <div class="piano-day__progress">
    <img width="310" height="93" src="/images/pianoday/progress.svg" alt="" />

    <div class="piano-day__notes">
      <svg
          v-for="(note, index) in notes"
          :key="note.id"
          width="11"
          height="30"
          :class="{
            '_success': note.success,
            '_error': note.error,
            '_current': gameActive && currentIndex === index && !note.success && !note.error
          }"
      >
        <path d="M9.80091 23.3996C10.7184 25.1468 9.3369 27.6727 6.71177 29.0532C4.08663 30.4337 1.21507 30.1469 0.297557 28.3997C-0.620003 26.661 0.761559 24.1265 3.3867 22.746C6.01184 21.3655 8.88335 21.6608 9.80091 23.3996Z" fill="currentColor"/>
        <path d="M10.2101 0.0518632L9.24112 0.046875L9.11432 24.6795L10.0833 24.6845L10.2101 0.0518632Z" fill="currentColor"/>
      </svg>
    </div>

    <div class="piano-day__note-labels" :class="{ '_visible': showLabels }">
      <div
          v-for="note in notes"
          :key="note.id"
          class="piano-day__note-label"
      >
        {{ note.label }}
      </div>
    </div>
  </div>
</template>
