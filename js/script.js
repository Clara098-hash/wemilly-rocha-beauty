document.addEventListener('DOMContentLoaded', function () {

  // ==========================================================
  // NÚMERO DO WHATSAPP — ÚNICO lugar que você precisa mudar.
  // Formato: código do país + DDD + número, só dígitos (sem +, espaço ou traço)
  // Exemplo: 55 (país) + 88 (DDD) + 993323004 (número) => TESTE ATUAL
  // ==========================================================
  var WHATSAPP_NUMBER = '5588994402235';

  // Aplica o número acima em todos os links de WhatsApp do site
  // (basta marcar o link com a classe "js-whatsapp-link" no HTML)
  document.querySelectorAll('.js-whatsapp-link').forEach(function (link) {
    link.setAttribute('href', 'https://api.whatsapp.com/send?phone=' + WHATSAPP_NUMBER);
  });

  // Ano no rodapé
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Menu mobile
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { mainNav.classList.remove('open'); });
    });
  }

  // Tabs do menu de serviços
  var tabs = document.querySelectorAll('#menuTabs .tab');
  var panels = document.querySelectorAll('.menu-list');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); });
      panels.forEach(function (p) { p.classList.remove('active'); });
      tab.classList.add('active');
      var target = document.getElementById(tab.dataset.target);
      if (target) target.classList.add('active');
    });
  });

  // Slider de depoimentos
  var track = document.getElementById('testiTrack');
  var dotsWrap = document.getElementById('testiDots');
  if (track && dotsWrap) {
    var slides = track.children.length;
    var current = 0;

    for (var i = 0; i < slides; i++) {
      var dot = document.createElement('button');
      if (i === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', 'Ir para depoimento ' + (i + 1));
      (function (index) {
        dot.addEventListener('click', function () { goToSlide(index); });
      })(i);
      dotsWrap.appendChild(dot);
    }

    function goToSlide(index) {
      current = index;
      track.style.transform = 'translateX(-' + (index * 100) + '%)';
      dotsWrap.querySelectorAll('button').forEach(function (d, idx) {
        d.classList.toggle('active', idx === index);
      });
    }

    setInterval(function () {
      goToSlide((current + 1) % slides);
    }, 6000);
  }

  // Formulário de agendamento -> WhatsApp
  var bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var nome = document.getElementById('nome').value.trim();
      var servico = document.getElementById('servico').value;
      var data = document.getElementById('data').value;
      var hora = document.getElementById('hora').value;
      var obs = document.getElementById('obs').value.trim();

      // Formata a data de yyyy-mm-dd para dd/mm/yyyy (mais legível na mensagem)
      var dataFormatada = data;
      if (data) {
        var partes = data.split('-');
        if (partes.length === 3) dataFormatada = partes[2] + '/' + partes[1] + '/' + partes[0];
      }

      var mensagem = 'Olá! Gostaria de agendar um horário na Wemilly Rocha Beauty.\n' +
        'Nome: ' + nome + '\n' +
        'Serviço: ' + servico + '\n' +
        'Data: ' + dataFormatada + '\n' +
        'Horário: ' + hora +
        (obs ? '\nObservações: ' + obs : '');

      // Link direto da API do WhatsApp — este SIM aceita texto pré-preenchido.
      // (o encurtador wa.link usado antes ignorava o texto anexado)
      var url = 'https://api.whatsapp.com/send?phone=' + WHATSAPP_NUMBER + '&text=' + encodeURIComponent(mensagem);
      window.open(url, '_blank');
    });
  }

  // Formulário de contato (demonstração local — configure um backend/serviço de envio real)
  var contactForm = document.getElementById('contactForm');
  var contactNote = document.getElementById('contactNote');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      contactNote.textContent = 'Mensagem pronta! Conecte este formulário a um serviço de e-mail (ex: Formspree, EmailJS) para receber os envios automaticamente.';
      contactForm.reset();
    });
  }
});
