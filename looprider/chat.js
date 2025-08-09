// chat.js - simple refresh-based chat using localStorage
document.addEventListener('DOMContentLoaded', function(){
  const chatName = document.getElementById('chatName');
  const chatMessage = document.getElementById('chatMessage');
  const sendChat = document.getElementById('sendChat');
  const chatList = document.getElementById('chatList');

  function loadChat(){
    const messages = JSON.parse(localStorage.getItem('lr_chat') || '[]');
    chatList.innerHTML = '';
    if (messages.length === 0) chatList.innerHTML = '<p class="small">No messages yet.</p>';
    messages.forEach(m => {
      const div = document.createElement('div');
      div.className = 'ride-item';
      div.innerHTML = `<strong>${m.name}</strong> <span class="small">(${new Date(m.time).toLocaleString()})</span><br>${m.text}`;
      chatList.appendChild(div);
    });
  }

  sendChat.addEventListener('click', function(){
    const name = chatName.value.trim() || 'Guest';
    const text = chatMessage.value.trim();
    if (!text) return alert('Write a message first');
    const messages = JSON.parse(localStorage.getItem('lr_chat') || '[]');
    messages.push({ name, text, time: new Date().toISOString() });
    localStorage.setItem('lr_chat', JSON.stringify(messages));
    chatMessage.value = '';
    loadChat();
  });

  loadChat();
});