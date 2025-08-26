<script setup lang="ts">
import CardAdd from "@/views/card/components/CardAdd.vue";
import { useCardStore} from "@/stores/cardStore.ts";
import type { TypeCard, CardElementType } from "@/stores/cardStore.ts";
import {computed, ref } from "vue";
import IconPlus from "@/components/ui/icons/IconPlus.vue";
import IconBasket from "@/components/ui/icons/IconBasket.vue";

const cardStore = useCardStore();
const cards = computed<TypeCard[]>(() => cardStore.cardList);
const activeCardId = ref<string | null>(null);

const elements = ref<CardElementType[]>([
  {
    label: 'Кнопка',
    content: 'Тык',
    value: 'button',
    class: 'card__button'
  },
  {
    label: 'Описание',
    content: 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur',
    value: 'textarea',
    class: 'card__description',
  },
  {
    label: 'Текст',
    content: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using \'Content here, content here\', making it look like readable English.',
    value: 'div',
    class: 'card__description',
  },
]);

function toggleScrollbar(cardId: string) {
  activeCardId.value = activeCardId.value === cardId ? null : cardId;
}

function isCardActive(cardId: string): boolean {
  return activeCardId.value === cardId;
}
</script>

<template>
  <div class="card">
    <div class="card__wrapper">
      <div
        class="card__item"
        v-for="card in cards"
        :key="card.id"
      >
        <div class="card__title">{{ card.name }}</div>
        <component
          v-for="(item, key) in card.elements"
          :key="key"
          :is="item.value"
          :class="item.class"
          :rows="5"
        >
          {{ item.content }}
        </component>

        <button
          class="card__add-element"
          @click="toggleScrollbar(card.id)"
        >
          <IconPlus :size="10" />
          Добавить элемент
        </button>
        <div
          class="card__scrollbar"
          :class="{'card__scrollbar--active': isCardActive(card.id)}"
        >
        <span
          v-for="item in elements"
          @click="cardStore.addElementToCard(card.id, item); toggleScrollbar(null)"
        >
          {{ item.label }}
        </span>
        </div>

        <div class="card__type">Тип карточки</div>
        <IconBasket
          class="card__basket"
          @click="cardStore.deleteCard(card.id)"
        />
      </div>
      <CardAdd />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.card {
  &__wrapper {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  &__item {
    position: relative;
    display: flex;
    flex-direction: column;
    width: 500px;
    height: max-content;
    padding: 24px 29px 18px 24px;
    border-radius: 12px;
    border: 1px solid #343B4F;
    background: #0B1739;
    box-shadow: 1px 1px 1px 0 rgba(16, 25, 52, 0.40);
  }

  &__title {
    color: #ffffff;
    font-size: 12px;
    font-style: normal;
    font-weight: 600;
    line-height: 14px;
  }

  &__description {
    margin-top: 6px;
    color: #AEB9E1;
    background: #1A253C;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: 18px;
    resize: vertical;
  }

  &__add-element {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 5px;
    padding: 10px 0;
    margin-top: 20px;
    background: none;
    border: none;
    color: #B6C2CF;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.4s ease;

    &:hover {
      color: #ffffff;
    }
  }

  &__scrollbar {
    display: flex;
    flex-direction: column;
    width: 100%;
    background: #B6C2CF;
    border-radius: 4px;
    transition: all 0.2s ease;
    max-height: 0;
    overflow: hidden;

    span {
      padding: 12px 16px;
      color: #000000;
      cursor: pointer;
      &:hover {
        background: #C5D0DC;
      }
    }

    &--active {
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: rgba(0, 0, 0, 0.1) transparent;
      height: 100%;
      max-height: 200px;
    }
  }

  &__button {
    width: 100px;
    margin-top: 24px;
    text-align: center;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    border-radius: 10px;
    border: 2px solid #CB3CFF;
    background: linear-gradient(128deg, #CB3CFF 19.86%, #7F25FB 68.34%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    cursor: pointer;
  }

  &__type {
    width: max-content;
    margin-top: 37px;
    padding: 3px 6px;
    border-radius: 2px;
    border: 0.6px solid rgba(87, 195, 255, 0.20);
    background: rgba(87, 195, 255, 0.20);
    color: #ffffff;
    font-size: 11px;
    font-style: normal;
    font-weight: 500;
    line-height: 14px;
  }

  &__basket {
    position: absolute;
    top: 10px;
    right: 10px;
  }
}
</style>
