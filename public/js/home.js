// =========================== CONTACT WIDGET (pilihan AI / WhatsApp) ===========================
(function () {
  var fab = document.getElementById('contactFab');
  var card = document.getElementById('contactCard');
  var closeBtn = document.getElementById('contactClose');
  var choiceView = document.getElementById('contactChoiceView');
  var aiView = document.getElementById('aiChatView');
  var openAiBtn = document.getElementById('openAiChatBtn');
  var aiBackBtn = document.getElementById('aiChatBack');
  var aiCloseBtn = document.getElementById('aiChatClose');
  var aiForm = document.getElementById('aiChatForm');
  var aiInput = document.getElementById('aiChatInput');
  var aiMessages = document.getElementById('aiChatMessages');

  if (!fab || !card || !closeBtn) return;

  var chatHistory = []; // { role: 'user'|'assistant', content: string }

  function openCard() { card.hidden = false; fab.setAttribute('aria-expanded', 'true'); }
  function closeCard() { card.hidden = true; fab.setAttribute('aria-expanded', 'false'); }

  function showChoice() { choiceView.hidden = false; aiView.hidden = true; }
  function showAiChat() { choiceView.hidden = true; aiView.hidden = false; aiInput.focus(); }

  fab.addEventListener('click', function () {
    card.hidden ? openCard() : closeCard();
  });
  closeBtn.addEventListener('click', closeCard);
  aiCloseBtn.addEventListener('click', closeCard);
  aiBackBtn.addEventListener('click', showChoice);
  if (openAiBtn) openAiBtn.addEventListener('click', showAiChat);

  document.addEventListener('click', function (e) {
    if (!card.hidden && !card.contains(e.target) && e.target !== fab && !fab.contains(e.target)) {
      closeCard();
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !card.hidden) closeCard();
  });

  function appendMessage(text, who) {
    var el = document.createElement('div');
    el.className = 'ai-msg ai-msg-' + who;
    el.textContent = text;
    aiMessages.appendChild(el);
    aiMessages.scrollTop = aiMessages.scrollHeight;
    return el;
  }

  function appendTyping() {
    var el = document.createElement('div');
    el.className = 'ai-msg ai-msg-bot ai-msg-typing';
    el.id = 'aiTypingIndicator';
    el.innerHTML = '<span></span><span></span><span></span>';
    aiMessages.appendChild(el);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  function removeTyping() {
    var el = document.getElementById('aiTypingIndicator');
    if (el) el.remove();
  }

  if (aiForm) {
    aiForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = aiInput.value.trim();
      if (!text) return;

      appendMessage(text, 'user');
      chatHistory.push({ role: 'user', content: text });
      aiInput.value = '';
      aiInput.disabled = true;
      appendTyping();

      fetch('/api/chat-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ history: chatHistory })
      })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          removeTyping();
          var reply = data && data.reply ? data.reply : 'Maaf, saya sedang tidak bisa membalas. Coba lagi ya.';
          appendMessage(reply, 'bot');
          chatHistory.push({ role: 'assistant', content: reply });
        })
        .catch(function () {
          removeTyping();
          appendMessage('Terjadi kendala koneksi. Silakan coba lagi.', 'bot');
        })
        .finally(function () {
          aiInput.disabled = false;
          aiInput.focus();
        });
    });
  }
})();