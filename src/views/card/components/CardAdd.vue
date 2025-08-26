<script setup lang="ts">
import IconPlus from "@/components/ui/icons/IconPlus.vue";
import { reactive, ref } from "vue";
import IconBasket from "@/components/ui/icons/IconBasket.vue";
import { useCardStore } from "@/stores/cardStore.ts";
import { nanoid } from 'nanoid';

const cardStore = useCardStore();
const hidden = ref(false);
const fieldsError = reactive({
  name: '',
});

function validateForm() {
  const errorMessage = 'Необходимо заполнить поле!';
  fieldsError.name = '';

  if (cardStore.card.name == '') {
    fieldsError.name = errorMessage;
  }

  return fieldsError.name.length !== 0;
}

function addNewCard() {
  if (validateForm()) return false;
  cardStore.card.id = nanoid();
  cardStore.cardList.push(cardStore.card);
  closeForm();
}

function closeForm() {
  hidden.value = false;
  resetErrorMessage();
  cardStore.deleteCard();
}

function resetErrorMessage() {
  fieldsError.name = '';
}

</script>

<template>
<div class="card-add" :class="{ 'card-add--expanded': hidden }">
  <span
    v-if="!hidden"
    @click="hidden = true"
  >
    <IconPlus />
    Добавить карточку
  </span>
  <div class="card-add__item" v-else>
    <div class="card-add__label">
      {{ fieldsError.name || 'Название карточки:' }}
    </div>
    <input
      id="card-name-input"
      name="cardName"
      class="card-add__name"
      :class="{'card-add__name--error': fieldsError.name}"
      type="text"
      v-model="cardStore.card.name"
      placeholder="Введите имя:"
      @input="fieldsError.name = ''"
    >

    <div class="card-add__footer">
      <button
        class="card-add__button"
        @click="addNewCard()"
      >
        Добавить список
      </button>

      <IconBasket
        class="card-add__basket"
        @click="closeForm()"
      />
    </div>
  </div>
</div>

</template>

<style scoped lang="scss">
.card-add {
  display: flex;
  align-items: center;
  width: 500px;
  height: max-content;
  gap: 10px;
  text-align: center;
  border-radius: 10px;
  border: 1px solid #343B4F;
  background: #0B1739;
  box-shadow: 1px 1px 1px 0 rgba(16, 25, 52, 0.40);

  &__label {
    text-align: start;
    font-weight: 400;
    font-size: 10px;
    line-height: 14px;
    color: #ffffff;
    margin-bottom: 4px;
  }

  &--expanded {
    cursor: default;
  }

  span {
    display: block;
    width: 100%;
    height: 100%;
    margin: 0 auto;
    padding: 5px;
    cursor: pointer;
  }

  &__name {
    height: 30px;
    border-radius: 4px;
    border: 0.6px solid #343B4F;
    background: #0B1739;
    color: #AEB9E1;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: 14px;
    padding-left: 5px;

    &--error {
      border-color: #e94b51;
      &::placeholder {
        color: #e94b51;
      }
    }
  }

  &__item {
    display: flex;
    flex-direction: column;
    width: 100%;
    padding: 5px 10px;
  }

  &__button {
    width: 137px;
    padding: 6px 16px;
    border: none;
    border-radius: 4px;
    background: #CB3CFF;
    color: #ffffff;
    text-align: center;
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    line-height: 14px;
    cursor: pointer;
  }

  &__footer {
    display: flex;
    align-items: center;
    justify-content: start;
    gap: 13px;
    margin-top: 8px;
  }

  &__basket {
    cursor: pointer;
  }
}
</style>
