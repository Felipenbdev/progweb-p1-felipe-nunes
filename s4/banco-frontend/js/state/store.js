let clientes = [];
let listeners = [];

export const store = {
  getClientes() {
    return clientes;
  },

  setClientes(novosClientes) {
    clientes = novosClientes;
    listeners.forEach((listener) => listener(clientes));
  },

  subscribe(listener) {
    listeners.push(listener);

    return () => {
      listeners = listeners.filter((item) => item !== listener);
    };
  },
};