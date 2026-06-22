/* ================================================================
   scripts.js — Lógica interativa da página WebAulas

   COMO USAR:
   Para vincular este arquivo ao HTML, coloque ANTES de </body>:
   <script src="js/scripts.js"></script>

   IMPORTANTE: o <script> fica no FINAL do body para garantir
   que todo o HTML já foi carregado antes de o JS tentar
   acessar os elementos da página.

   ESTRUTURA DESTE ARQUIVO:
   1. Demo 1 — Alterar texto, cor e tamanho
   2. Demo 2 — Adicionar e remover classes CSS
   3. Demo 3 — Criar elementos na página dinamicamente
================================================================ */


/* ================================================================
   DEMO 1 — ALTERAR TEXTO, COR E TAMANHO
   
   O JavaScript lê os valores dos inputs do HTML e aplica
   diretamente no estilo do elemento alvo.
================================================================ */

/**
 * Lê os valores dos controles e aplica no elemento #texto-demo.
 * Chamada pelo botão "Aplicar" e em tempo real pelos eventos de input.
 */
function aplicarTexto() {
  // getElementById('id') → busca o elemento com aquele id
  const el    = document.getElementById('texto-demo');
  const texto = document.getElementById('input-texto').value;
  const cor   = document.getElementById('input-cor').value;
  const tam   = document.getElementById('select-tamanho').value;

  el.textContent    = texto; // altera o texto visível
  el.style.color    = cor;   // altera a cor via CSS inline
  el.style.fontSize = tam;   // altera o tamanho da fonte
}

/**
 * Volta o elemento e os controles para os valores iniciais.
 */
function resetarTexto() {
  const el = document.getElementById('texto-demo');

  // Volta o elemento ao estado inicial
  el.textContent    = 'Olá, mundo!';
  el.style.color    = '#6c63ff';
  el.style.fontSize = '1.4rem';

  // Volta os controles também
  document.getElementById('input-texto').value        = 'Olá, mundo!';
  document.getElementById('input-cor').value          = '#6c63ff';
  document.getElementById('select-tamanho').value     = '1.4rem';
}

/*
  addEventListener(evento, função) = "escuta" um evento no elemento.
  'input'  → dispara enquanto o usuário digita/altera o valor.
  'change' → dispara quando o valor muda e o foco sai do elemento.
*/
document.getElementById('input-texto').addEventListener('input', aplicarTexto);
document.getElementById('input-cor').addEventListener('input', aplicarTexto);
document.getElementById('select-tamanho').addEventListener('change', aplicarTexto);


/* ================================================================
   DEMO 2 — ADICIONAR E REMOVER CLASSES CSS

   classList é a API nativa do JavaScript para manipular
   classes CSS de um elemento:
     .add('nome')     → adiciona a classe
     .remove('nome')  → remove a classe
     .toggle('nome')  → adiciona se não tem, remove se tem
     .contains('nome')→ retorna true/false
   
   Usamos um Set() para registrar quais classes estão ativas.
   Set é uma coleção que não aceita valores duplicados.
================================================================ */

// Set guarda quais classes estão ativas no momento
const classesAtivas = new Set();

/**
 * Adiciona ou remove uma classe do parágrafo de demonstração.
 * Se a classe já estiver ativa, ela é removida (comportamento toggle).
 * @param {string} nome - Nome da classe CSS a adicionar/remover
 */
function adicionarClasse(nome) {
  const paragrafo = document.getElementById('paragrafo-demo');

  if (classesAtivas.has(nome)) {
    // Classe já está ativa → remover
    paragrafo.classList.remove(nome);
    classesAtivas.delete(nome);
  } else {
    // Classe não está ativa → adicionar
    paragrafo.classList.add(nome);
    classesAtivas.add(nome);
  }

  // Atualiza a exibição das classes ativas abaixo dos botões
  atualizarTagsClasses();
}

/**
 * Remove todas as classes ativas do parágrafo.
 */
function limparClasses() {
  const paragrafo = document.getElementById('paragrafo-demo');

  // forEach percorre cada item do Set e executa a função
  classesAtivas.forEach(function(classe) {
    paragrafo.classList.remove(classe);
  });

  classesAtivas.clear(); // esvazia o Set
  atualizarTagsClasses();
}

/**
 * Atualiza a área de tags que mostra quais classes estão ativas.
 * Cria um elemento <span> para cada classe ativa.
 */
function atualizarTagsClasses() {
  const container = document.getElementById('classes-ativas');

  // Limpa o conteúdo atual
  container.innerHTML = '';

  if (classesAtivas.size === 0) {
    // Nenhuma classe ativa — mostra mensagem padrão
    const msg = document.createElement('span');
    msg.textContent = 'Classes ativas: nenhuma';
    msg.style.color = '#7b82a8';
    msg.style.fontSize = '0.85rem';
    container.appendChild(msg);
    return; // sai da função aqui
  }

  // Cria uma tag visual para cada classe ativa
  classesAtivas.forEach(function(classe) {
    const tag = document.createElement('span'); // cria o elemento
    tag.textContent = '.' + classe;              // define o texto
    tag.className   = 'tag-classe';              // aplica a classe CSS
    container.appendChild(tag);                  // insere no DOM
  });
}


/* ================================================================
   DEMO 3 — CRIAR ELEMENTOS NA PÁGINA DINAMICAMENTE

   document.createElement('tag') cria um novo elemento HTML.
   element.appendChild(filho) insere o filho DENTRO do elemento.
   
   Fluxo:
   1. Ler o texto do input
   2. Criar um novo <div>
   3. Preencher com número, texto e botão de remover
   4. Inserir no container da lista
================================================================ */

// Contador para numerar os itens
let contadorItens = 0;

/**
 * Lê o input, cria um novo item na lista e o insere na página.
 */
function adicionarItem() {
  const input     = document.getElementById('input-novo-item');
  const container = document.getElementById('lista-container');
  const texto     = input.value.trim(); // .trim() remove espaços extras

  // Validação: não adiciona item vazio
  if (!texto) {
    input.style.borderColor = '#ff6584'; // borda vermelha de aviso
    setTimeout(function() {
      input.style.borderColor = ''; // remove o aviso após 1 segundo
    }, 1000);
    return; // para a execução da função
  }

  // Remove a mensagem "nenhum item" na primeira adição
  if (contadorItens === 0) {
    container.innerHTML = '';
  }

  contadorItens++;

  /* ── Criação dos elementos ────────────────────────────────── */

  // Elemento container do item
  const item = document.createElement('div');
  item.className = 'item-lista';

  // Número do item
  const numero = document.createElement('span');
  numero.textContent = contadorItens + '.';
  numero.className   = 'numero';

  // Texto do item
  const conteudo = document.createElement('span');
  conteudo.textContent = texto;
  conteudo.className   = 'conteudo';

  // Botão de remover
  const btnRemover = document.createElement('button');
  btnRemover.textContent = '×';
  btnRemover.className   = 'btn-remover';

  // Evento de clique no botão remover
  btnRemover.addEventListener('click', function() {
    // Anima a saída do item
    item.style.opacity   = '0';
    item.style.transform = 'translateX(20px)';

    // Remove o elemento do DOM após a animação terminar
    setTimeout(function() {
      item.remove();
    }, 200);
  });

  /* ── Montar e inserir na página ───────────────────────────── */

  // Adiciona os filhos ao item (ordem importa!)
  item.appendChild(numero);
  item.appendChild(conteudo);
  item.appendChild(btnRemover);

  // Adiciona o item ao container na página
  container.appendChild(item);

  // Limpa o input e mantém o foco para o usuário continuar digitando
  input.value = '';
  input.focus();
}

/**
 * Remove todos os itens da lista e volta ao estado inicial.
 */
function limparLista() {
  const container = document.getElementById('lista-container');
  container.innerHTML = '<span style="color:#7b82a8; font-size:0.9rem;">Nenhum item ainda. Adicione o primeiro! 👆</span>';
  contadorItens = 0;
}

/*
  Permite pressionar Enter para adicionar item,
  em vez de precisar clicar no botão.
  
  e.key → identifica qual tecla foi pressionada.
*/
document.getElementById('input-novo-item').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    adicionarItem();
  }
});
