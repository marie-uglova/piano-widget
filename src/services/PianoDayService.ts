export interface ServiceResponse {
    httpStatus: number;
    success: boolean;
    error?: string;
}

export class PianoGameService {
    public static async sendResult(gameData: { completed: boolean }): Promise<ServiceResponse> {
        // Имитируем задержку сети
        await new Promise(resolve => setTimeout(resolve, 500));

        console.log("Мок API: отправка результата", gameData);

        // Всегда возвращаем успех
        return {
            httpStatus: 200,
            success: true
        };

        // Для тестирования ошибки:
        // return {
        //     httpStatus: 500,
        //     success: false,
        //     error: "Ошибка сервера (мок)"
        // };
    }
}
