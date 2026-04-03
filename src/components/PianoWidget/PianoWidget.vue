<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from "vue";
import PianoModal from "./PianoModal.vue";
import PianoProgress from "./PianoProgress.vue";
import PianoControls from "./PianoControls.vue";
import PianoKeyboard from "./PianoKeyboard.vue";
import { usePianoGame } from "./composables/usePianoGame";
import { useAudio } from "./composables/useAudio";
import { STORAGE_KEYS } from "./constants/storage";

// Модальное окно
const showModal = ref(false);
const modalType = ref<"success" | "error">("success");

const openSuccessModal = () => {
  modalType.value = "success";
  showModal.value = true;
};

const openErrorModal = () => {
  modalType.value = "error";
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
};

// Игра
const {
  gameActive,
  currentIndex,
  notes,
  checkNote,
  resetAndStart,
  stopGame
} = usePianoGame();

// Аудио
const {
  activeKey,
  sampleIsPlaying,
  rangeValue,
  playTune,
  onPlaySample,
  handleVolume,
  initAudio,
  cleanup
} = useAudio();

// Локальное состояние
const showLabels = ref(false);
const startButton = ref<HTMLButtonElement | null>(null);

const scrollToBottom = () => {
  setTimeout(() => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth"
    });
  }, 100);
};

// Данные для клавиатуры
const pianoKeys = ref([
  { note: "C3", type: "white", label: "До1" },
  { note: "Db3", type: "black", label: "" },
  { note: "D3", type: "white", label: "Ре" },
  { note: "Eb3", type: "black", label: "" },
  { note: "E3", type: "white", label: "Ми" },
  { note: "F3", type: "white", label: "Фа" },
  { note: "Gb3", type: "black", label: "" },
  { note: "G3", type: "white", label: "Соль" },
  { note: "Ab3", type: "black", label: "" },
  { note: "A3", type: "white", label: "Ля" },
  { note: "Bb3", type: "black", label: "" },
  { note: "B3", type: "white", label: "Си" },
  { note: "C4", type: "white", label: "До2" },
  { note: "Db4", type: "black", label: "" },
  { note: "D4", type: "white", label: "Ре" },
  { note: "Eb4", type: "black", label: "" },
  { note: "E4", type: "white", label: "Ми" },
  { note: "F4", type: "white", label: "Фа" },
  { note: "Gb4", type: "black", label: "" },
  { note: "G4", type: "white", label: "Соль" },
  { note: "Ab4", type: "black", label: "" },
  { note: "A4", type: "white", label: "Ля" },
  { note: "Bb4", type: "black", label: "" },
  { note: "B4", type: "white", label: "Си" },
  { note: "C5", type: "white", label: "До3" }
]);

// Маппинг клавиатуры
const keyMap: Record<string, string> = {
  "KeyA": "C3", "KeyS": "D3", "KeyD": "E3", "KeyF": "F3",
  "KeyG": "G3", "KeyH": "A3", "KeyJ": "B3", "KeyK": "C4",
  "KeyL": "D4", "Semicolon": "E4", "Quote": "F4", "KeyZ": "G4",
  "KeyX": "A4", "KeyC": "B4", "KeyV": "C5", "KeyQ": "Db3",
  "KeyW": "Eb3", "KeyE": "Gb3", "KeyR": "Ab3", "KeyT": "Bb3",
  "KeyY": "Db4", "KeyU": "Eb4", "KeyI": "Gb4", "KeyO": "Ab4", "KeyP": "Bb4"
};

const onKeyClick = (note: string) => {
  playTune(note);
  checkNote(note, openSuccessModal, openErrorModal);
};

const onStartStop = () => {
  if (gameActive.value) {
    stopGame();
    if (startButton.value) startButton.value.textContent = "Начать";
  } else {
    resetAndStart(() => {
      if (startButton.value) startButton.value.textContent = "Стоп";
    });
  }
};

const toggleLabels = () => {
  showLabels.value = !showLabels.value;
};

const handleKeydown = (e: KeyboardEvent) => {
  const code = e.code;
  if (keyMap.hasOwnProperty(code)) {
    e.preventDefault();
    const note = keyMap[code];
    playTune(note);
    checkNote(note, openSuccessModal, openErrorModal);
  }
};

watch(rangeValue, (newValue) => {
  handleVolume(newValue);
});

const handleResize = () => {
  const isLandscape = window.innerWidth > window.innerHeight;

  if (isLandscape) {
    scrollToBottom();
  }
};

onMounted(() => {
  initAudio();

  const completed = localStorage.getItem(STORAGE_KEYS.PIANO_COMPLETED) === "true";
  if (completed && startButton.value) {
    startButton.value.style.display = "none";
  }

  document.addEventListener("keydown", handleKeydown);

  window.addEventListener("resize", handleResize);
  window.addEventListener("orientationchange", handleResize);

  if (window.innerWidth > window.innerHeight) {
    scrollToBottom();
  }
});

onUnmounted(() => {
  document.removeEventListener("keydown", handleKeydown);
  cleanup();

  window.removeEventListener("resize", handleResize);
  window.removeEventListener("orientationchange", handleResize);
});
</script>

<template>
  <div class="piano-day">
    <div class="piano-day__subtitle">Можно играть</div>

    <div class="piano-day__widget-container">
      <div class="piano-day__widget">
        <div class="piano-day__board">
          <PianoProgress
              :notes="notes"
              :currentIndex="currentIndex"
              :gameActive="gameActive"
              :showLabels="showLabels"
          />

          <PianoControls
              :sampleIsPlaying="sampleIsPlaying"
              :rangeValue="rangeValue"
              @toggle-labels="toggleLabels"
              @play-sample="onPlaySample"
              @start-stop="onStartStop"
              @update-range="(val) => rangeValue = val"
          />
        </div>

        <PianoKeyboard
            :pianoKeys="pianoKeys"
            :showLabels="showLabels"
            :activeKey="activeKey"
            @key-click="onKeyClick"
        />
      </div>
    </div>
  </div>

  <Teleport to="body">
    <div v-if="showModal" class="red-modal" @click.self="closeModal">
      <PianoModal
          :type="modalType"
          @close="closeModal"
      />
    </div>
  </Teleport>
</template>
