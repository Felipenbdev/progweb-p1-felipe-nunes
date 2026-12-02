let tutores = [];
let listeners = [];

export const store = {
  getTutores() {
    return tutores;
  },

  setTutores(novosTutores) {
    tutores = novosTutores;
    listeners.forEach((listener) => listener(tutores));
  },

  subscribe(listener) {
    listeners.push(listener);

    return () => {
      listeners = listeners.filter((item) => item !== listener);
    };
  },
};