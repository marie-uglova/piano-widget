<script setup lang="ts">
import PianoRange from "./PianoRange.vue";

defineProps<{
  sampleIsPlaying: boolean;
  rangeValue: number;
}>();

defineEmits<{
  (e: "toggle-labels"): void;
  (e: "play-sample"): void;
  (e: "start-stop"): void;
  (e: "update-range", value: number): void;
}>();
</script>

<template>
  <div class="piano-day__nav">
    <div class="piano-day__nav-row">
      <button @click="$emit('toggle-labels')" class="button _outlined piano-day__tip">
        Подсказка
      </button>
      <button @click="$emit('play-sample')" class="piano-day__play" :class="{ '_playing': sampleIsPlaying }">
        <img src="/images/pianoday/play.svg" alt="" />
      </button>
      <img src="/images/pianoday/volume.svg" alt="" />
      <PianoRange
          :value="rangeValue"
          @update:value="$emit('update-range', $event)"
          :min="0"
          :max="1"
          :step="0.1"
      />
    </div>
    <div class="piano-day__nav-row">
      <button ref="startButton" @click="$emit('start-stop')" class="button _red piano-day__button">
        Начать
      </button>
    </div>
  </div>
</template>
