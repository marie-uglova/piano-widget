<script setup lang="ts">
const props = defineProps<{
  type?: "success" | "error";
}>();

const emit = defineEmits<{
  (e: "close"): void;
}>();

const handleButtonClick = () => {
  emit("close");
};
</script>

<template>
  <div class="red-modal__content">

    <!-- Успешный попап -->
    <template v-if="type === 'success'">
      <div class="red-modal__title">
        Поздравляем, мелодия верная!
        Скидка применится в корзине
      </div>
      <router-link class="red-modal__link" :to="{ name: 'direct-link', params: { url: '/promo/skidka-10-na-klavishnye'} }">
        Условия акции
      </router-link>
      <router-link class="button _large red-modal__button" to="/catalog">
        В каталог
      </router-link>
    </template>

    <!-- Неуспешный попап -->
    <template v-else-if="type === 'error'">
      <div class="red-modal__title">
        Упс, вы ошиблись!
        Попробуйте еще раз, Мы в вас верим!
      </div>
      <button class="button _large red-modal__button" @click="handleButtonClick">
        Вернуться к музицированию
      </button>
    </template>

    <!-- Дефолтный попап -->
    <template v-else>
      <div class="red-modal__title">
        Заголовок
      </div>
      <button class="button _large red-modal__button" @click="handleButtonClick">
        Понятно
      </button>
    </template>

  </div>
</template>
