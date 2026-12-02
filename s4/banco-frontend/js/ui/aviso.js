const elementoAviso = document.querySelector('#aviso');

export function mostrarAviso(mensagem, tipo = 'success') {
  elementoAviso.textContent = mensagem;
  elementoAviso.className = `alert alert-${tipo}`;
}

export function esconderAviso() {
  elementoAviso.textContent = '';
  elementoAviso.className = 'alert d-none';
}