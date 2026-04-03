import { ref, reactive } from "vue";
import { PianoGameService } from "@/services/PianoDayService";
import { STORAGE_KEYS } from "../constants/storage";

export const usePianoGame = () => {
    const gameActive = ref(false);
    const currentIndex = ref(0);
    const errorTimeout = ref<ReturnType<typeof setTimeout> | null>(null);
    const isSending = ref(false);
    const isGameCompleted = ref(false);
    const sequence = ref(["C3", "G3", "D4", "C4", "F4", "G4", "A4", "C4"]);

    const notes = reactive([
        { id: 0, label: "До1", success: false, error: false },
        { id: 1, label: "Соль", success: false, error: false },
        { id: 2, label: "Ре", success: false, error: false },
        { id: 3, label: "До2", success: false, error: false },
        { id: 4, label: "Фа", success: false, error: false },
        { id: 5, label: "Соль", success: false, error: false },
        { id: 6, label: "Ля", success: false, error: false },
        { id: 7, label: "До2", success: false, error: false }
    ]);

    const clearNoteClasses = () => {
        notes.forEach(note => {
            note.success = false;
            note.error = false;
        });
    };

    const setNoteClass = (index: number, className: "_success" | "_error") => {
        if (index >= 0 && index < notes.length) {
            if (className === "_success") {
                notes[index].success = true;
                notes[index].error = false;
            } else {
                notes[index].error = true;
                notes[index].success = false;
            }
        }
    };

    const stopGame = () => {
        if (errorTimeout.value) clearTimeout(errorTimeout.value);
        gameActive.value = false;
        currentIndex.value = 0;
        clearNoteClasses();
    };

    const sendGameResult = async () => {
        if (isSending.value) return { success: false };
        isSending.value = true;

        const result = await PianoGameService.sendResult({ completed: true });

        console.log("Результат от сервера:", result);

        if (result.httpStatus === 200 && result.success) {
            isSending.value = false;
            return { success: true };
        }

        isSending.value = false;

        if (result.httpStatus === 400) {
            return { success: false, errorMessage: result.error || "Ошибка при отправке" };
        }

        if (result.httpStatus === 500) {
            return { success: false, errorMessage: "SERVER_500" };
        }

        return { success: false, errorMessage: result.error || "Неизвестная ошибка" };
    };

    const finishGame = async (onSuccess: () => void, onError: (message: string) => void) => {
        if (isGameCompleted.value) return;

        const result = await sendGameResult();

        if (result.success) {
            localStorage.setItem(STORAGE_KEYS.PIANO_COMPLETED, "true");
            isGameCompleted.value = true;
            stopGame();
            onSuccess();
        } else {
            onError(result.errorMessage || "Что-то пошло не так");
        }
    };

    const resetAndStart = (onStart: () => void) => {
        stopGame();
        gameActive.value = true;
        currentIndex.value = 0;
        clearNoteClasses();
        onStart();
    };

    const checkNote = (playedNote: string, onSuccess: () => void, onError: (message: string) => void) => {
        if (!gameActive.value) return;

        const expectedNote = sequence.value[currentIndex.value];

        if (playedNote === expectedNote) {
            setNoteClass(currentIndex.value, "_success");
            currentIndex.value++;

            if (currentIndex.value >= sequence.value.length) {
                finishGame(onSuccess, onError);
            }
        } else {
            setNoteClass(currentIndex.value, "_error");
            onError("Неправильная нота");
            gameActive.value = false;

            if (errorTimeout.value) clearTimeout(errorTimeout.value);
            errorTimeout.value = setTimeout(() => {
                stopGame();
                errorTimeout.value = null;
            }, 400);
        }
    };

    return {
        gameActive,
        currentIndex,
        notes,
        sequence,
        isGameCompleted,
        checkNote,
        resetAndStart,
        stopGame,
    };
};
