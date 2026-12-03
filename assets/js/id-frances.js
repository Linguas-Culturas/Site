// Script do cabecalho mobile
    const btn = document.getElementById("hamburger");
    const menu = document.getElementById("mobile-menu");

    if (btn && menu) {
      btn.addEventListener("click", () => {
        const aberto = menu.classList.toggle("open");
        btn.classList.toggle("open", aberto);
        btn.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
        btn.setAttribute("aria-expanded", String(aberto));
      });
    }

    //Script das bolinhas de idiomas
    document.querySelectorAll(".explorar-idiomas .circulo").forEach(el => {
      el.addEventListener("mouseenter", () => {
        el.classList.add("animando");
      });
      el.addEventListener("mouseleave", () => {
        setTimeout(() => {
          el.classList.remove("animando");
        }, 600);
      });
    });

    //Script das curiosidades
    //Crio uma funcao que aumenta o numero atual do card
    function iniciarContador(numero) {
      let atual = Number(numero.textContent);
      let final = Number(numero.dataset.final);
      //Ja que sao 60fps, significa que terei 120 quadros de animacao
      const duracao = 2000;
      const fps = 60;
      const passo = (final-atual)/120;
      //SetInterval é tipo um loop while em C, com um timer entre iteracoes (50ms aqui)
      const intervalo = setInterval(() => {
        atual += passo;
        numero.textContent = Math.ceil(atual);
        if (atual >= final) {
          atual = final;
          numero.textContent = final;
          //Encerra o loop
          clearInterval(intervalo);
        }
      }, 17);
    }
    const curiosidades = document.querySelectorAll(".info");
    //Crio uma constante observadora / vigia, que vigiará "entries"
    const observador = new IntersectionObserver((entries) => {
        entries.forEach((item, index) => {
          //se o item de entries for observado...
          if(item.isIntersecting) {
            setTimeout(() => {
              //Torna o item visivel, coleta o numero que ele contem e incia o contador
              item.target.classList.add("visivel");
              const numero = item.target.querySelector(".numero");
              //Nao inicia o contador caso o card nao tenha um numero (ONU)
              if (numero) {
                iniciarContador(numero);
              }
              //Cancela a vigilia
              observador.unobserve(item.target);
            }, index*100);
          }
        });
    });
    //Inicia a vigilia, mandando a constante observador observe cada curiosidade
    curiosidades.forEach(item => {
      observador.observe(item);
    });
    //Script dos materiais didaticos
    const destaque = document.querySelector(".material-destaque");
    const miniaturas = document.querySelectorAll(".miniatura");
    miniaturas.forEach(item => {
      item.addEventListener("click", (event) => {
        event.preventDefault();
        destaque.classList.add("fade");
        setTimeout(() => {
          const minDestaque = document.querySelector(".ativa");
          minDestaque.classList.remove("ativa");
          item.classList.add("ativa");
          document.getElementById("titulo-destaque")
            .textContent = item.dataset.titulo;
          document.getElementById("descricao-destaque")
            .textContent = item.dataset.desc;
          document.getElementById("img-destaque")
            .src = item.dataset.img;
          document.getElementById("link-destaque")
            .href = item.dataset.link;
          document.getElementById("botao-destaque")
            .href = item.dataset.link;
          destaque.classList.remove("fade");
        }, 300);
      });
    });

    // Carrossel de registros das oficinas de francês.
    const midiasCarrosselFrances = [
      { arquivo: 'fotoInicial.jpeg', alt: 'Registro inicial das oficinas de francês' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.19.jpeg', alt: 'Estudantes em atividade na oficina de francês' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.20.jpeg', alt: 'Momento de aprendizagem nas oficinas de francês' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.20 (1).jpeg', alt: 'Participantes reunidos em atividade de francês' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.20 (2).jpeg', alt: 'Turma de francês em encontro do projeto' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.20 (3).jpeg', alt: 'Vivência de língua francesa no COLTEC' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.21.jpeg', alt: 'Registro de oficina de francês' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.21 (1).jpeg', alt: 'Estudantes participando de uma atividade de francês' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.21 (2).jpeg', alt: 'Encontro de aprendizagem da turma de francês' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.21 (3).jpeg', alt: 'Registro coletivo das oficinas de francês' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.24.jpeg', alt: 'Atividade cultural nas oficinas de francês' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.25.jpeg', alt: 'Estudantes em momento de aprendizagem' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.25 (1).jpeg', alt: 'Turma em atividade de língua francesa' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.25 (2).jpeg', alt: 'Registro de encontro das oficinas de francês' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.25 (3).jpeg', alt: 'Participantes do projeto em atividade de francês' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.26.jpeg', alt: 'Vivência cultural de francês no COLTEC' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.26 (1).jpeg', alt: 'Estudantes reunidos na oficina de francês' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.26 (2).jpeg', alt: 'Registro de aula da turma de francês' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.27.jpeg', alt: 'Atividade coletiva nas oficinas de francês' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.27 (1).jpeg', alt: 'Turma participando de encontro do projeto' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.27 (2).jpeg', alt: 'Momento de aprendizagem em francês' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.27 (3).jpeg', alt: 'Registro das oficinas de francês' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.28.jpeg', alt: 'Estudantes em atividade cultural' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.28 (1).jpeg', alt: 'Encontro de estudantes na oficina de francês' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.28 (2).jpeg', alt: 'Participantes do Línguas-Culturas em atividade' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.19.29.jpeg', alt: 'Registro de aula de francês' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.21.13.jpeg', alt: 'Vivência nas oficinas de francês' },
      { arquivo: 'WhatsApp Image 2026-12-03 at 14.21.14.jpeg', alt: 'Encerramento de atividade da turma de francês' },
      { arquivo: 'WhatsApp Video 2026-12-03 at 14.19.24.mp4', alt: 'Vídeo com registros da oficina de francês', video: true },
      { arquivo: 'fotofinal.jpeg', alt:'Estudantes fazendo croqui de moda'},
      { arquivo: 'fotofinal2.jpeg', alt: 'Membros do projeto com o livro didático'},
      { arquivo: 'fotofinal3.jpeg', alt: 'Professora com os livros didáticos'}
    ];

    document.querySelectorAll('[data-frances-carousel]').forEach((carrossel) => {
      let atual = 0;
      let intervalo;
      carrossel.innerHTML = `<div class="frances-apresentacao-carousel__track">${midiasCarrosselFrances.map((midia) => `<figure class="frances-apresentacao-carousel__slide">${midia.video ? `<video controls muted playsinline preload="metadata" aria-label="${midia.alt}"><source src="assets/carrosselFrances/${midia.arquivo}" type="video/mp4"></video>` : `<img src="assets/carrosselFrances/${midia.arquivo}" alt="${midia.alt}" loading="lazy">`}</figure>`).join('')}</div><button class="frances-apresentacao-carousel__button frances-apresentacao-carousel__button--prev" type="button" aria-label="Foto anterior">‹</button><button class="frances-apresentacao-carousel__button frances-apresentacao-carousel__button--next" type="button" aria-label="Próxima foto">›</button><div class="frances-apresentacao-carousel__footer"><div class="frances-apresentacao-carousel__dots" aria-label="Selecionar registro"></div><span class="frances-apresentacao-carousel__counter" aria-live="polite"></span></div>`;
      const trilho = carrossel.querySelector('.frances-apresentacao-carousel__track');
      const slides = [...carrossel.querySelectorAll('.frances-apresentacao-carousel__slide')];
      const dots = slides.map((_, indice) => {
        const dot = document.createElement('button');
        dot.type = 'button'; dot.className = 'frances-apresentacao-carousel__dot';
        dot.setAttribute('aria-label', `Mostrar registro ${indice + 1} de ${slides.length}`);
        dot.addEventListener('click', () => { mostrar(indice); reiniciar(); });
        carrossel.querySelector('.frances-apresentacao-carousel__dots').append(dot);
        return dot;
      });
      if (slides.length > 10) carrossel.querySelector('.frances-apresentacao-carousel__dots').hidden = true;
      function mostrar(indice) {
        atual = (indice + slides.length) % slides.length;
        trilho.style.transform = `translateX(-${atual * 100}%)`;
        slides.forEach((slide, slideIndice) => slide.setAttribute('aria-hidden', String(slideIndice !== atual)));
        dots.forEach((dot, dotIndice) => dot.setAttribute('aria-current', String(dotIndice === atual)));
        carrossel.querySelector('.frances-apresentacao-carousel__counter').textContent = `${atual + 1} / ${slides.length}`;
      }
      function iniciar() { window.clearInterval(intervalo); intervalo = window.setInterval(() => mostrar(atual + 1), 3200); }
      function reiniciar() { iniciar(); }
      carrossel.querySelector('.frances-apresentacao-carousel__button--prev').addEventListener('click', () => { mostrar(atual - 1); reiniciar(); });
      carrossel.querySelector('.frances-apresentacao-carousel__button--next').addEventListener('click', () => { mostrar(atual + 1); reiniciar(); });
      carrossel.addEventListener('mouseenter', () => window.clearInterval(intervalo));
      carrossel.addEventListener('mouseleave', iniciar);
      carrossel.addEventListener('focusin', () => window.clearInterval(intervalo));
      carrossel.addEventListener('focusout', iniciar);
      mostrar(0); iniciar();
    });
