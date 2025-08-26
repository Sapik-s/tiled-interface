import { defineStore } from 'pinia';
import { cloneDeep } from 'lodash';
import { nanoid } from "nanoid";

export type TypeCard = {
  id: string,
  name: string,
  type: string,
  elements: CardElementType[];
};

export type CardElementType = {
  label: string,
  content: string,
  value: string,
  class: string,
}

const DEFAULT_CARD_PARAMS: TypeCard = {
  id: '',
  name: '',
  type: '',
  elements: [],
}

export const useCardStore = defineStore('card', {
  state: (): {
    card: TypeCard,
    cardList: TypeCard[],
  } => ({
    card: cloneDeep(DEFAULT_CARD_PARAMS),
    cardList: [],
  }),
  actions: {
    deleteCard(id: string | null = null) {
      if (id) {
        this.cardList = this.cardList.filter(card => card.id !== id);
      } else {
        this.card = cloneDeep(DEFAULT_CARD_PARAMS);
      }
    },

    addElementToCard(cardId: string, element: CardElementType) {
      const card = this.cardList.find(card => card.id === cardId);
      if (card) {
        const newElement = {
          ...cloneDeep(element),
          id: nanoid()
        };
        card.elements.push(newElement);
      }
    },
  },
});
