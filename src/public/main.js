const socket = io();
const form = document.getElementById('form');
const input = document.getElementById('input');
const messages = document.getElementById('messages');

function appendMessage(msg, own=false) {
  const li = document.createElement('li');
  if(own) li.classList.add('me');
  const time = new Date(msg.ts).toLocaleTimeString();
  li.textContent = `[${time}] ${msg.id.substring(0,6)}: ${msg.text}`;
  messages.appendChild(li);
  messages.scrollTop = messages.scrollHeight;
}

socket.on('chat message', (msg) => {
  appendMessage(msg, msg.id === socket.id);
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (input.value) {
    socket.emit('chat message', input.value);
    input.value = '';
  }
});
