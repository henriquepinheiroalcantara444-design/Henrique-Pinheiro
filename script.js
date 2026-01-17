/* =====================================
   ROLAGEM SUAVE (COMPATÍVEL)
===================================== */
var menuLinks = document.querySelectorAll('.menu a');

for (var i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener('click', function (e) {
        e.preventDefault();

        var targetId = this.getAttribute('href');
        var target = document.querySelector(targetId);

        if (target) {
            var top = target.offsetTop;

            window.scrollTo({
                top: top - 80,
                behavior: 'smooth'
            });
        }
    });
}

/* =====================================
   MENU ATIVO NO SCROLL (SIMPLIFICADO)
===================================== */
var sections = document.getElementsByTagName('section');

window.addEventListener('scroll', function () {
    var scrollPos = window.pageYOffset || document.documentElement.scrollTop;

    for (var i = 0; i < sections.length; i++) {
        var sec = sections[i];
        var secTop = sec.offsetTop - 120;
        var secHeight = sec.offsetHeight;
        var id = sec.getAttribute('id');

        if (scrollPos >= secTop && scrollPos < secTop + secHeight) {
            for (var j = 0; j < menuLinks.length; j++) {
                menuLinks[j].classList.remove('active');
                if (menuLinks[j].getAttribute('href') === '#' + id) {
                    menuLinks[j].classList.add('active');
                }
            }
        }
    }
});

/* =====================================
   ANIMAÇÃO DOS SERVIÇOS (FALLBACK)
===================================== */
var servicos = document.getElementsByClassName('servico');

/* Se o navegador NÃO suporta IntersectionObserver */
if (!('IntersectionObserver' in window)) {

    for (var i = 0; i < servicos.length; i++) {
        servicos[i].style.opacity = '1';
        servicos[i].style.transform = 'translateY(0)';
    }

} else {

    var observer = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
                entries[i].target.style.opacity = '1';
                entries[i].target.style.transform = 'translateY(0)';
            }
        }
    }, {
        threshold: 0.2
    });

    for (var i = 0; i < servicos.length; i++) {
        servicos[i].style.opacity = '0';
        servicos[i].style.transform = 'translateY(25px)';
        servicos[i].style.transition = 'all 0.6s ease';
        observer.observe(servicos[i]);
    }
}

/* =====================================
   BOTÃO WHATSAPP (TOUCH + MOUSE)
===================================== */
var whatsappBtn = document.querySelector('.whatsapp-flutuante');

if (whatsappBtn) {

    whatsappBtn.addEventListener('touchstart', function () {
        whatsappBtn.style.transform = 'scale(1.1)';
    });

    whatsappBtn.addEventListener('touchend', function () {
        whatsappBtn.style.transform = 'scale(1)';
    });

    whatsappBtn.addEventListener('mouseenter', function () {
        whatsappBtn.style.transform = 'scale(1.1)';
    });

    whatsappBtn.addEventListener('mouseleave', function () {
        whatsappBtn.style.transform = 'scale(1)';
    });
}

/* =====================================
   LOG DE CARREGAMENTO
===================================== */
console.log('Site Pinheiro Tech carregado com compatibilidade total ✅');
