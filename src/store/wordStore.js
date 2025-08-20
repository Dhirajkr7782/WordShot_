import { create } from 'zustand';

const wordStore = create((set) => ({
  wordList: [],
  word: '',
  setWordList: (list) => set((state) => ({ ...state, wordList: list })),
  setWord: (newWord) => set((state) => ({ ...state, word: newWord })),
}));

export default wordStore;