import { ref } from "vue";
import { AUDIO_CONFIG } from "../constants/audio";

export const useAudio = () => {
    const audio = ref<HTMLAudioElement | null>(null);
    const sampleAudio = ref<HTMLAudioElement | null>(null);
    const sampleIsPlaying = ref(false);
    const activeKey = ref<string | null>(null);
    const rangeValue = ref(0.3);

    const playTune = (key: string) => {
        if (!audio.value) return;
        audio.value.src = `${AUDIO_CONFIG.BASE_URL}/${key}.mp3`;
        audio.value.play();
        activeKey.value = key;
        setTimeout(() => {
            if (activeKey.value === key) {
                activeKey.value = null;
            }
        }, 150);
    };

    const onPlaySample = () => {
        if (!sampleAudio.value) return;

        if (sampleAudio.value.paused || sampleAudio.value.ended) {
            sampleAudio.value.play()
                .then(() => {
                    sampleIsPlaying.value = true;
                })
                .catch(err => console.error("Ошибка воспроизведения:", err));
        } else {
            sampleAudio.value.pause();
            sampleAudio.value.currentTime = 0;
            sampleIsPlaying.value = false;
        }
    };

    const handleVolume = (value: number) => {
        if (audio.value) audio.value.volume = value;
        if (sampleAudio.value) sampleAudio.value.volume = value;
    };

    const initAudio = () => {
        audio.value = new Audio();
        sampleAudio.value = new Audio(`${AUDIO_CONFIG.BASE_URL}/output.mp3`);

        audio.value.volume = rangeValue.value;
        sampleAudio.value.volume = rangeValue.value;

        sampleAudio.value.addEventListener("ended", () => {
            sampleIsPlaying.value = false;
        });
    };

    const cleanup = () => {
        if (audio.value) {
            audio.value.pause();
            audio.value = null;
        }
        if (sampleAudio.value) {
            sampleAudio.value.pause();
            sampleAudio.value = null;
        }
    };

    return {
        activeKey,
        sampleIsPlaying,
        rangeValue,
        playTune,
        onPlaySample,
        handleVolume,
        initAudio,
        cleanup,
    };
};
