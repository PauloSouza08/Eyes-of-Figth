// Script responsável por comportamento simples de UI e simulações de placeholders
(function(){
  function $(sel){return document.querySelector(sel)}
  function $all(sel){return document.querySelectorAll(sel)}

  // Toggle menu para mobile
  function bindNav(toggleId, navId){
    var t = document.getElementById(toggleId)
    var nav = document.querySelector('.main-nav')
    if(!t) return
    t.addEventListener('click', function(){
      if(nav.style.display === 'block') nav.style.display = ''
      else nav.style.display = 'block'
    })
  }
  bindNav('navToggle')
  bindNav('navToggle2')
  bindNav('navToggle3')
  bindNav('navToggle4')

  // Simula envio de formulário (apenas front-end para projeto)
  window.handleContact = function(ev){
    ev.preventDefault();
    var name = document.getElementById('name').value || 'Usuário'
    alert('Obrigado, '+name+'! Sua mensagem foi recebida.')
    ev.target.reset()
    return false
  }

  // Placeholder para integração AR (descrição e orientação)
  window.ARInstruction = function(){
    return {
      requiredSpace: '2m x 2m',
      recommendedHeadset: 'Óculos RV compatível com ArToolkit / WebXR (simulado)'
    }
  }

})();

// Abrir modais
document.querySelectorAll('[data-modal]').forEach(el => {
    el.addEventListener('click', () => {
        const modalId = el.getAttribute('data-modal');
        const modal = document.getElementById(`modal-${modalId}`);
        if (modal) modal.classList.add('active');
    });
});

// Fechar modais
document.querySelectorAll('.close').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.closest('.modal').classList.remove('active');
    });
});

// Fechar ao clicar fora do conteúdo
window.addEventListener('click', e => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

function praticarArte(nomeArte){
  alert("O programa de prática de "+nomeArte+" ainda está em desenvolvimento. Agradecemos a compreensão.");
}