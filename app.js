const petActor = document.getElementById('petActor');
const speechBubble = document.getElementById('speechBubble');
const screenLabel = document.getElementById('screenLabel');
const connectionState = document.getElementById('connectionState');
const petStateText = document.getElementById('petStateText');
const petAgentName = document.getElementById('petAgentName');
const connectBtn = document.getElementById('connectBtn');
const connectionHint = document.getElementById('connectionHint');
const agentNameInput = document.getElementById('agentName');
const endpointInput = document.getElementById('agentEndpoint');
const statusButtons = [...document.querySelectorAll('.status-btn')];

const STATES = {
  idle: {
    label: '摸鱼中',
    speech: '今天先轻松一点。',
    screen: '空闲待命',
  },
  thinking: {
    label: '动脑中',
    speech: '我在想怎么处理这件事。',
    screen: '正在规划',
  },
  working: {
    label: '打工中',
    speech: '收到，正在认真干活。',
    screen: '执行任务中',
  },
  replying: {
    label: '回复中',
    speech: '马上就回你。',
    screen: '生成回复中',
  },
  done: {
    label: '刚下班',
    speech: '搞定啦，下一单呢？',
    screen: '任务完成',
  },
  error: {
    label: '翻车了',
    speech: '哎呀，这里需要人工介入。',
    screen: '执行失败',
  },
};

let currentState = 'idle';
let connected = false;

function renderState(state) {
  currentState = state;
  const meta = STATES[state];
  petActor.className = `pet-actor ${state}`;
  speechBubble.textContent = meta.speech;
  screenLabel.textContent = meta.screen;
  petStateText.textContent = meta.label;
  statusButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.status === state);
  });
}

statusButtons.forEach((btn) => {
  btn.addEventListener('click', () => renderState(btn.dataset.status));
});

connectBtn.addEventListener('click', () => {
  connected = true;
  petAgentName.textContent = agentNameInput.value.trim() || '未命名 Agent';
  connectionState.textContent = '已连接';
  connectionHint.textContent = `已连接到 ${endpointInput.value.trim() || 'ws://127.0.0.1:18789'}（演示模式）`;
  renderState('working');
});

petActor.addEventListener('click', () => {
  const lines = {
    idle: '我在呢，要不要给我派个任务？',
    thinking: '再给我一点时间，我快想出来了。',
    working: '别催，我真的在做。',
    replying: '回复已经在路上了。',
    done: '今天表现不错吧？',
    error: '我们一起排一下问题？',
  };
  speechBubble.textContent = lines[currentState];
});

renderState('idle');
