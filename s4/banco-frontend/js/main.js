import { clienteService } from './services/clienteService.js';
import { store } from './state/store.js';
import { mostrarAviso, esconderAviso } from './ui/aviso.js';
import {
  mostrarCarregando,
  mostrarErro,
  renderizarClientes,
} from './ui/clienteView.js';

const formulario = document.querySelector('#form-cliente');
const campoNome = document.querySelector('#cli-nome');
const campoCpf = document.querySelector('#cli-cpf');
const campoEmail = document.querySelector('#cli-email');
const botaoSalvar = document.querySelector('#cli-salvar');
const botaoCancelar = document.querySelector('#cli-cancelar');
const botaoRecarregar = document.querySelector('#clientes-recarregar');
const linhas = document.querySelector('#clientes-linhas');

let clienteEditando = null;

store.subscribe(renderizarClientes);

async function carregarClientes() {
  mostrarCarregando();

  try {
    const clientes = await clienteService.listar();
    store.setClientes(clientes);
  } catch (erro) {
    mostrarErro(erro.message);
  }
}

function limparFormulario() {
  formulario.reset();
  clienteEditando = null;
  botaoSalvar.textContent = 'Cadastrar cliente';
  botaoCancelar.classList.add('d-none');
}

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  esconderAviso();

  const dados = {
    nome: campoNome.value.trim(),
    cpf: campoCpf.value.trim(),
    email: campoEmail.value.trim(),
  };

  try {
    if (clienteEditando !== null) {
      await clienteService.atualizar(clienteEditando, dados);
      mostrarAviso('Cliente atualizado com sucesso!');
    } else {
      await clienteService.cadastrar(dados);
      mostrarAviso('Cliente cadastrado com sucesso!');
    }

    limparFormulario();
    await carregarClientes();
  } catch (erro) {
    mostrarAviso(erro.message, 'danger');
  }
});

linhas.addEventListener('click', async (evento) => {
  const botao = evento.target.closest('button[data-acao]');

  if (!botao) return;

  const id = botao.dataset.id;
  const acao = botao.dataset.acao;

  if (acao === 'editar') {
    const cliente = store.getClientes().find(
      (item) => String(item.id) === String(id),
    );

    if (!cliente) return;

    clienteEditando = id;
    campoNome.value = cliente.nome;
    campoCpf.value = cliente.cpf;
    campoEmail.value = cliente.email ?? '';

    botaoSalvar.textContent = 'Salvar alterações';
    botaoCancelar.classList.remove('d-none');
    campoNome.focus();
  }

  if (acao === 'excluir') {
    if (!confirm('Deseja realmente excluir este cliente?')) return;

    try {
      await clienteService.excluir(id);
      mostrarAviso('Cliente excluído com sucesso!');
      await carregarClientes();
    } catch (erro) {
      mostrarAviso(erro.message, 'danger');
    }
  }
});

botaoCancelar.addEventListener('click', limparFormulario);
botaoRecarregar.addEventListener('click', carregarClientes);

carregarClientes();