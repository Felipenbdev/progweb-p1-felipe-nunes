let pets = [];
let listeners = [];

export const petStore = {
  getPets() {
    return pets;
  },

  setPets(novosPets) {
    pets = novosPets;
    listeners.forEach((listener) => listener(pets));
  },

  subscribe(listener) {
    listeners.push(listener);

    return () => {
      listeners = listeners.filter((item) => item !== listener);
    };
  },
};