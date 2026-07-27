/* ==========================================
   Popup de produto complementar
========================================== */

(function () {
  if (window.mpmPopupComplementarIniciado) return;
  window.mpmPopupComplementarIniciado = true;

  function obterPopup() {
    return document.getElementById('popup-produto-complementar');
  }

  function abrirPopupComplementar() {
    var popup = obterPopup();

    if (!popup) return;

    popup.classList.add('is-visible');
    popup.setAttribute('aria-hidden', 'false');
    document.body.classList.add('popup-complementar-aberto');
  }

  function fecharPopupComplementar() {
    var popup = obterPopup();

    if (!popup) return;

    popup.classList.remove('is-visible');
    popup.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('popup-complementar-aberto');
  }

  function atualizarPrecoDaVariante() {
    var seletor = document.getElementById(
      'popup-complementar-variante'
    );

    var preco = document.getElementById(
      'popup-complementar-preco'
    );

    if (!seletor || !preco || seletor.tagName !== 'SELECT') {
      return;
    }

    var opcaoSelecionada =
      seletor.options[seletor.selectedIndex];

    if (opcaoSelecionada && opcaoSelecionada.dataset.preco) {
      preco.textContent = opcaoSelecionada.dataset.preco;
    }
  }

  function atualizarMiniCarrinho() {
  return fetch(
  window.Shopify.routes.root +
    'cart?view=mini-cart&_=' +
    Date.now(),
  {
    method: 'GET',
    headers: {
      'X-Requested-With': 'XMLHttpRequest'
    },
    cache: 'no-store'
  })
    .then(function (response) {
      if (!response.ok) {
        throw new Error('Não foi possível atualizar o carrinho.');
      }

      return response.text();
    })
    .then(function (html) {
      var documentoAtualizado = new DOMParser().parseFromString(
        html,
        'text/html'
      );

      var carrinhoNovo =
        documentoAtualizado.querySelector('.mini-cart');

      var carrinhoAtual =
        document.querySelector('.mini-cart');

      if (carrinhoNovo && carrinhoAtual) {
  carrinhoAtual.innerHTML = carrinhoNovo.innerHTML;
}
})
.then(function () {
  return fetch(
   window.Shopify.routes.root + 'cart.js?_=' + Date.now(),
    {
      cache: 'no-store'
    }
  );
})
.then(function (response) {
  if (!response.ok) {
    throw new Error('Não foi possível atualizar o contador.');
  }

  return response.json();
})
.then(function (carrinho) {
  var contadores = document.querySelectorAll(
    '.header__cart-count'
  );

  contadores.forEach(function (contador) {
    contador.textContent = carrinho.item_count;

    if (carrinho.item_count > 0) {
      contador.removeAttribute('hidden');
      contador.style.display = '';
    } else {
      contador.setAttribute('hidden', '');
      contador.style.display = 'none';
    }
  });
});
}

function abrirDrawerCarrinho() {
  var botoes = document.querySelectorAll(
    '.header__cart-toggle[data-action="open-drawer"][aria-controls="mini-cart"]'
  );

  var botaoVisivel = null;

  botoes.forEach(function (botao) {
    var estilo = window.getComputedStyle(botao);

    if (
      estilo.display !== 'none' &&
      estilo.visibility !== 'hidden' &&
      botao.offsetParent !== null
    ) {
      botaoVisivel = botao;
    }
  });

  if (botaoVisivel) {
    botaoVisivel.dispatchEvent(
      new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
        view: window
      })
    );

    return;
  }

  var miniCarrinho = document.getElementById('mini-cart');

  if (miniCarrinho) {
    miniCarrinho.setAttribute('aria-hidden', 'false');
  }
}

  function adicionarProdutoComplementar() {
    var seletor = document.getElementById(
      'popup-complementar-variante'
    );

    var botao = document.getElementById(
      'popup-complementar-adicionar'
    );

    if (!seletor || !botao) return;

    var varianteId = seletor.value;

    if (!varianteId) return;

    var textoOriginal = botao.textContent;

    botao.disabled = true;
    botao.textContent = 'Adicionando...';

    fetch(window.Shopify.routes.root + 'cart/add.js', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest'
      },
      body: JSON.stringify({
        items: [
          {
            id: Number(varianteId),
            quantity: 1
          }
        ]
      })
    })
      .then(function (response) {
        if (!response.ok) {
          return response.json().then(function (erro) {
            throw new Error(
              erro.description ||
              'Não foi possível adicionar o produto.'
            );
          });
        }

        return response.json();
      })
      .then(function (dados) {
  botao.textContent = 'Adicionado ao carrinho';

  return atualizarMiniCarrinho()
.then(function () {

    document.dispatchEvent(
        new CustomEvent('cart:refresh', {
            bubbles: true,
            detail: {
                scrollToTop: false
            }
        })
    );

    setTimeout(function () {
  fecharPopupComplementar();

  setTimeout(function () {
    abrirDrawerCarrinho();
  }, 150);

  botao.disabled = false;
  botao.textContent = textoOriginal;
}, 900);

});
})
.catch(function (erro) {
        console.error(
          'Erro ao adicionar produto complementar:',
          erro
        );

        botao.disabled = false;
        botao.textContent = textoOriginal;

        alert(
          erro.message ||
          'Não foi possível adicionar o produto. Tente novamente.'
        );
      });
  }

  document.addEventListener('product:added', function () {
    var popup = obterPopup();

    if (!popup) return;

    setTimeout(abrirPopupComplementar, 250);
  });

  document.addEventListener('click', function (evento) {
    var botaoFecharPopup = evento.target.closest(
  '[data-fechar-popup-complementar]'
);

if (botaoFecharPopup) {
  fecharPopupComplementar();

  if (
    botaoFecharPopup.classList.contains(
      'popup-complementar__botao-secundario'
    )
  ) {
    setTimeout(function () {
      abrirDrawerCarrinho();
    }, 150);
  }

  return;
}

    if (
      evento.target.closest(
        '#popup-complementar-adicionar'
      )
    ) {
      adicionarProdutoComplementar();
    }
  });

  document.addEventListener('change', function (evento) {
    if (
      evento.target.id === 'popup-complementar-variante'
    ) {
      atualizarPrecoDaVariante();
    }
  });

  document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape') {
      fecharPopupComplementar();
    }
  });
})();