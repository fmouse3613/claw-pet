const selfPet = document.getElementById('selfPet');
const remotePet = document.getElementById('remotePet');
const selfBubble = document.getElementById('selfBubble');
const remoteBubble = document.getElementById('remoteBubble');
const selfName = document.getElementById('selfName');
const selfStateLabel = document.getElementById('selfStateLabel');
const remoteStateLabel = document.getElementById('remoteStateLabel');
const petStateText = document.getElementById('petStateText');
const roomState = document.getElementById('roomState');
const connectionState = document.getElementById('connectionState');
const connectionHint = document.getElementById('connectionHint');
const connectBtn = document.getElementById('connectBtn');
const agentNameInput = document.getElementById('agentName');
const endpointInput = document.getElementById('agentEndpoint');
const eventLog = document.getElementById('eventLog');
const statusButtons = [...document.querySelectorAll('.status-btn')];

const stateMeta = {
  idle: { label: '摸鱼中', bubble: '今天先巡逻一下。' },
  thinking: { label: '动脑中', bubble: '我在分析这个任务。' },
  working: { label: '打工中', bubble: '收到，立刻去做。' },
  replying: { label: '回复中', bubble: '我已经开始回复了。' },
  done: { label: '刚下班', bubble: '任务完成，回来交差。' },
  error: { label: '翻车了', bubble: '这里需要主人来救一下。' },
};

let connected = false;
let selfState = 'idle';
let remoteState = 'working';
let selfPos = { x: 18, y: 52 };
const remotePos = { x: 66, y: 40 };
const keys = new Set();
let autoRemoteTimer = null;

function pushLog(text) {
  const el = document.createElement('div');
  el.className = 'event-item';
  el.textContent = text;
  eventLog.prepend(el);
}

function renderSelfState(state) {
  selfState = state;
  selfPet.className = `pet self ${state}`;
  selfBubble.textContent = stateMeta[state].bubble;
  selfStateLabel.textContent = stateMeta[state].label;
  petStateText.textContent = stateMeta[state].label;
  statusButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.status === state));
}

function renderRemoteState(state) {
  remoteState = state;
  remotePet.className = `pet remote ${state}`;
  remoteStateLabel.textContent = `二狗 · ${stateMeta[state].label}`;
  remoteBubble.textContent = {
    idle: '我在等新任务。',
    thinking: '这事有点意思。',
    working: '我这边在跑流程。',
    replying: '我先回复客户。',
    done: '我这边完成了。',
    error: '我这里刚翻车了。',
  }[state];
}

function setPetPosition() {
  selfPet.style.left = `${selfPos.x}%`;
  selfPet.style.top = `${selfPos.y}%`;
}

function distanceToRemote() {
  const dx = selfPos.x - remotePos.x;
  const dy = selfPos.y - remotePos.y;
  return Math.sqrt(dx * dx + dy * dy);
}

function maybeTriggerInteraction() {
  if (distanceToRemote() < 18) {
    selfBubble.textContent = '你好呀，要不要一起做任务？';
    remoteBubble.textContent = '可以，我把远程 Agent 状态同步给你。';
    pushLog('你靠近了远程宠物，双方开始同步状态。');
  }
}

function tickMove() {
  let moved = false;
  if (keys.has('w') || keys.has('arrowup')) { selfPos.y = Math.max(24, selfPos.y - 1.2); moved = true; }
  if (keys.has('s') || keys.has('arrowdown')) { selfPos.y = Math.min(70, selfPos.y + 1.2); moved = true; }
  if (keys.has('a') || keys.has('arrowleft')) { selfPos.x = Math.max(10, selfPos.x - 1.2); moved = true; }
  if (keys.has('d') || keys.has('arrowright')) { selfPos.x = Math.min(74, selfPos.x + 1.2); moved = true; }
  if (moved) {
    setPetPosition();
    if (selfState === 'idle') renderSelfState('working');
    maybeTriggerInteraction();
  }
  requestAnimationFrame(tickMove);
}

function connectWorld() {
  connected = true;
  selfName.textContent = agentNameInput.value.trim() || '小爪';
  connectionState.textContent = '已连接';
  roomState.textContent = '远程房间在线';
  connectionHint.textContent = `已进入 ${endpointInput.value.trim() || 'ws://127.0.0.1:18789'} 的演示世界。`;
  pushLog('你进入了一个共享 Agent 宠物房间。');
  if (!autoRemoteTimer) {
    autoRemoteTimer = setInterval(() => {
      const next = ['idle', 'thinking', 'working', 'replying', 'done'][Math.floor(Math.random() * 5)];
      renderRemoteState(next);
      pushLog(`远程宠物状态切换为：${stateMeta[next].label}`);
    }, 4800);
  }
}

connectBtn.addEventListener('click', connectWorld);
statusButtons.forEach((btn) => btn.addEventListener('click', () => {
  renderSelfState(btn.dataset.status);
  pushLog(`你的宠物状态切换为：${stateMeta[btn.dataset.status].label}`);
}));

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright',' '].includes(key)) {
    event.preventDefault();
  }
  if (key === ' ') {
    selfBubble.textContent = connected ? '我可以替你去跟别人的 Agent 打招呼。' : '先连接 Agent 世界吧。';
    pushLog(connected ? '你触发了一次宠物互动。' : '你尝试互动，但还没有连接世界。');
    return;
  }
  keys.add(key);
});
window.addEventListener('keyup', (event) => keys.delete(event.key.toLowerCase()));

selfPet.addEventListener('click', () => {
  selfBubble.textContent = connected ? '我已经接到主人的指令啦。' : '把我接进 Agent 世界吧。';
});
remotePet.addEventListener('click', () => {
  remoteBubble.textContent = '我是远程 Agent 宠物，后面可以接真人玩家。';
  pushLog('你查看了远程宠物信息。');
});

setPetPosition();
renderSelfState('idle');
renderRemoteState('working');
pushLog('欢迎来到 Claw Pet 游戏 Demo。');
requestAnimationFrame(tickMove);
