document.addEventListener('DOMContentLoaded', () => {
  // ========== MENU MOBILE ==========
  const btnMenu = document.getElementById('btn-menu');
  const menuLista = document.getElementById('menu-lista');

  btnMenu.addEventListener('click', () => {
    const expanded = btnMenu.getAttribute('aria-expanded') === 'true' || false;
    btnMenu.setAttribute('aria-expanded', !expanded);
    menuLista.classList.toggle('aberto');
  });

  // Fechar menu ao clicar em um link
  document.querySelectorAll('.navegacao__link').forEach(link => {
    link.addEventListener('click', () => {
      menuLista.classList.remove('aberto');
      btnMenu.setAttribute('aria-expanded', 'false');
    });
  });

  // ========== TEMA CLARO/ESCURO ==========
  const btnTema = document.getElementById('btn-tema');
  const temaSalvo = localStorage.getItem('tema');

  if (temaSalvo === 'escuro') {
    document.documentElement.setAttribute('data-tema', 'escuro');
    btnTema.querySelector('.btn-tema__icone').textContent = '☀️';
  }

  btnTema.addEventListener('click', () => {
    const isDark = document.documentElement.hasAttribute('data-tema');
    if (isDark) {
      document.documentElement.removeAttribute('data-tema');
      btnTema.querySelector('.btn-tema__icone').textContent = '🌙';
      localStorage.setItem('tema', 'claro');
    } else {
      document.documentElement.setAttribute('data-tema', 'escuro');
      btnTema.querySelector('.btn-tema__icone').textContent = '☀️';
      localStorage.setItem('tema', 'escuro');
    }
  });

  // ========== BOTÃO VOLTAR AO TOPO ==========
  const btnTopo = document.getElementById('btn-topo');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btnTopo.classList.add('visivel');
    } else {
      btnTopo.classList.remove('visivel');
    }
  });

  btnTopo.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ========== FILTRO DE DICAS ==========
  const filtros = document.querySelectorAll('.dicas__filtro-btn');
  const cards = document.querySelectorAll('.card-dica');
  const semResultados = document.getElementById('sem-resultados');

  filtros.forEach(btn => {
    btn.addEventListener('click', () => {
      // Ativar botão
      filtros.forEach(b => b.classList.remove('dicas__filtro-btn--ativo'));
      btn.classList.add('dicas__filtro-btn--ativo');

      const filtro = btn.dataset.filtro;
      let visiveis = 0;

      cards.forEach(card => {
        const categoria = card.dataset.categoria;
        if (filtro === 'todas' || categoria === filtro) {
          card.style.display = '';
          visiveis++;
        } else {
          card.style.display = 'none';
        }
      });

      semResultados.hidden = visiveis > 0;
    });
  });

  // ========== ACCORDION ==========
  const accordionBotoes = document.querySelectorAll('.accordion__cabecalho');

  accordionBotoes.forEach(botao => {
    botao.addEventListener('click', () => {
      const expanded = botao.getAttribute('aria-expanded') === 'true' || false;
      // Fecha todos
      accordionBotoes.forEach(b => b.setAttribute('aria-expanded', 'false'));
      document.querySelectorAll('.accordion__conteudo').forEach(c => c.hidden = true);
      // Abre o clicado se estava fechado
      if (!expanded) {
        botao.setAttribute('aria-expanded', 'true');
        botao.nextElementSibling.hidden = false;
      }
    });
  });

  // ========== MODAL "SAIBA MAIS" ==========
  const modal = document.getElementById('modal-dica');
  const fecharModal = document.getElementById('fechar-modal');
  const btnFecharModal = document.getElementById('btn-fechar-modal');
  const modalEmoji = document.getElementById('modal-emoji');
  const modalTitulo = document.getElementById('modal-titulo');
  const modalCorpo = document.getElementById('modal-corpo');

  const conteudoDicas = {
    irrigacao: {
      emoji: '💧',
      titulo: 'Irrigação por Gotejamento',
      texto: 'O sistema de irrigação por gotejamento libera água lentamente diretamente na base da planta, reduzindo a evaporação e o desperdício. <br><strong>Economia:</strong> até 60% em relação à aspersão convencional. Ideal para hortaliças e frutíferas.'
    },
    compostagem: {
      emoji: '🌍',
      titulo: 'Compostagem Natural',
      texto: 'A compostagem transforma restos de alimentos, folhas e esterco em húmus rico. <br><strong>Dica:</strong> mantenha a proporção de 2 partes de material seco (folhas) para 1 de úmido (restos). Revolva a cada 3 dias.'
    },
    solar: {
      emoji: '⚡',
      titulo: 'Energia Solar no Campo',
      texto: 'Painéis fotovoltaicos podem alimentar bombas d\'água, cercas elétricas e iluminação. O custo inicial é compensado em 3-5 anos com a economia na conta de luz.'
    },
    polinizadores: {
      emoji: '🐝',
      titulo: 'Proteção dos Polinizadores',
      texto: 'Abelhas são responsáveis por 75% da polinização de culturas. Evite inseticidas durante a floração e plante girassóis, cosmos e lavanda para atraí-las.'
    },
    chuva: {
      emoji: '🌧️',
      titulo: 'Captação de Água da Chuva',
      texto: 'Cada 1m² de telhado coleta cerca de 1 litro por mm de chuva. Instale calhas e cisternas para armazenar e use para irrigação.'
    },
    rotacao: {
      emoji: '🌿',
      titulo: 'Rotação de Culturas',
      texto: 'Exemplo de rotação: leguminosas (feijão) → gramíneas (milho) → folhosas (alface). Isso repõe nitrogênio e quebra ciclos de pragas.'
    }
  };

  document.querySelectorAll('.card-dica__btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const chave = btn.dataset.dica;
      const dados = conteudoDicas[chave];
      if (dados) {
        modalEmoji.textContent = dados.emoji;
        modalTitulo.textContent = dados.titulo;
        modalCorpo.innerHTML = `<p>${dados.texto}</p>`;
        modal.showModal();
      }
    });
  });

  fecharModal.addEventListener('click', () => modal.close());
  btnFecharModal.addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });

  // ========== VALIDAÇÃO NEWSLETTER ==========
  const formNews = document.getElementById('form-newsletter');
  const emailNews = document.getElementById('email-newsletter');
  const erroNews = document.getElementById('erro-newsletter');
  const sucessoNews = document.getElementById('sucesso-newsletter');

  formNews.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailNews.value.trim();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email)) {
      erroNews.hidden = false;
      sucessoNews.hidden = true;
    } else {
      erroNews.hidden = true;
      sucessoNews.hidden = false;
      emailNews.value = '';
      // Simulação de envio
      setTimeout(() => {
        sucessoNews.hidden = true;
      }, 5000);
    }
  });

  // ========== VALIDAÇÃO FORMULÁRIO DE CONTATO ==========
  const formContato = document.getElementById('form-contato');
  const campos = {
    nome: {
      input: document.getElementById('nome'),
      erro: document.getElementById('erro-nome'),
      valida: (v) => v.trim().length >= 3
    },
    email: {
      input: document.getElementById('email'),
      erro: document.getElementById('erro-email'),
      valida: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
    },
    assunto: {
      input: document.getElementById('assunto'),
      erro: document.getElementById('erro-assunto'),
      valida: (v) => v !== ''
    },
    mensagem: {
      input: document.getElementById('mensagem'),
      erro: document.getElementById('erro-mensagem'),
      valida: (v) => v.trim().length >= 10
    },
    termos: {
      input: document.getElementById('termos'),
      erro: document.getElementById('erro-termos'),
      valida: (v) => v === true
    }
  };

  const sucessoContato = document.getElementById('sucesso-contato');

  // Validação em tempo real
  Object.values(campos).forEach(({ input, erro, valida }) => {
    if (input.type === 'checkbox') {
      input.addEventListener('change', () => {
        erro.hidden = valida(input.checked);
      });
    } else {
      input.addEventListener('input', () => {
        erro.hidden = valida(input.value);
      });
    }
  });

  // Contador de mensagem
  const mensagem = document.getElementById('mensagem');
  const contadorMsg = document.getElementById('contador-mensagem');
  mensagem.addEventListener('input', () => {
    const len = mensagem.value.length;
    contadorMsg.textContent = `${len} / 500`;
  });

  formContato.addEventListener('submit', (e) => {
    e.preventDefault();
    let formValido = true;

    Object.entries(campos).forEach(([chave, { input, erro, valida }]) => {
      const valor = input.type === 'checkbox' ? input.checked : input.value;
      const valido = valida(valor);
      erro.hidden = valido;
      if (!valido) formValido = false;
    });

    if (formValido) {
      sucessoContato.hidden = false;
      formContato.reset();
      contadorMsg.textContent = '0 / 500';
      // Limpa indicadores de erro
      Object.values(campos).forEach(c => c.erro.hidden = true);
      setTimeout(() => {
        sucessoContato.hidden = true;
      }, 6000);
    }
  });

  // ========== ANIMAÇÃO DOS CONTADORES (HERO) ==========
  const contadores = document.querySelectorAll('[data-contador]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.contador);
        const incremento = target / 50;
        let atual = 0;
        const intervalo = setInterval(() => {
          atual += incremento;
          if (atual >= target) {
            el.textContent = target + (target === 100 ? '%' : '');
            clearInterval(intervalo);
          } else {
            el.textContent = Math.floor(atual);
          }
        }, 30);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  contadores.forEach(c => observer.observe(c));
});