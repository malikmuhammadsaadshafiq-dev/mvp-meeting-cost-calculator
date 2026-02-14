let items = JSON.parse(localStorage.getItem('items') || '[{"id":1704067200000,"role":"Senior Software Engineer","rate":150,"selected":true,"dateAdded":"2024-01-01"},{"id":1704153600000,"role":"Product Manager","rate":140,"selected":true,"dateAdded":"2024-01-02"},{"id":1704240000000,"role":"UX Designer","rate":130,"selected":true,"dateAdded":"2024-01-03"},{"id":1704326400000,"role":"DevOps Engineer","rate":145,"selected":false,"dateAdded":"2024-01-04"},{"id":1704412800000,"role":"Engineering Manager","rate":180,"selected":true,"dateAdded":"2024-01-05"},{"id":1704499200000,"role":"Scrum Master","rate":120,"selected":true,"dateAdded":"2024-01-06"}]');

let isRunning = false;
let startTime = null;
let elapsedTime = 0;
let timerInterval = null;
let currentCost = 0;

document.addEventListener('DOMContentLoaded', init);

function init() {
  renderItems();
  updateDisplay();
  
  document.getElementById('startBtn').addEventListener('click', startTimer);
  document.getElementById('stopBtn').addEventListener('click', stopTimer);
  document.getElementById('resetBtn').addEventListener('click', resetTimer);
  document.getElementById('settingsBtn').addEventListener('click', openSettings);
  document.getElementById('selectAllBtn').addEventListener('click', selectAll);
  document.getElementById('addSampleBtn').addEventListener('click', addSampleTeam);
  
  document.getElementById('addForm').addEventListener('submit', addItem);
}

function renderItems() {
  const list = document.getElementById('itemsList');
  const emptyState = document.getElementById('emptyState');
  
  if (items.length === 0) {
    list.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }
  
  emptyState.classList.add('hidden');
  list.innerHTML = '';
  
  items.forEach(item => {
    const div = document.createElement('div');
    div.className = `item-card ${item.selected ? 'selected' : ''}`;
    div.dataset.id = item.id;
    div.innerHTML = `
      <div class="item-info">
        <div class="item-role">${escapeHtml(item.role)}</div>
        <div class="item-rate">$${item.rate}/hr</div>
      </div>
      <div class="item-actions">
        <button class="toggle-btn ${item.selected ? 'active' : ''}" data-id="${item.id}" title="Toggle participant">
          ${item.selected ? '✓' : '○'}
        </button>
        <button class="delete-btn" data-id="${item.id}" title="Delete preset">🗑️</button>
      </div>
    `;
    list.appendChild(div);
  });
  
  document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleItem(parseInt(e.currentTarget.dataset.id));
    });
  });
  
  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      deleteItem(parseInt(e.currentTarget.dataset.id));
    });
  });
  
  updateParticipantSummary();
}

function addItem(e) {
  e.preventDefault();
  
  const roleInput = document.getElementById('roleInput');
  const rateInput = document.getElementById('rateInput');
  
  const role = roleInput.value.trim();
  const rate = parseInt(rateInput.value);
  
  if (!role || !rate || rate < 1) {
    showToast('Please enter valid role and rate');
    return;
  }
  
  const newItem = {
    id: Date.now(),
    role: role,
    rate: rate,
    selected: true,
    dateAdded: new Date().toISOString().split('T')[0]
  };
  
  items.push(newItem);
  localStorage.setItem('items', JSON.stringify(items));
  
  roleInput.value = '';
  rateInput.value = '';
  roleInput.focus();
  
  renderItems();
  updateDisplay();
  showToast('Team member added!');
}

function deleteItem(id) {
  const card = document.querySelector(`[data-id="${id}"]`);
  if (card) {
    card.classList.add('removing');
    setTimeout(() => {
      items = items.filter(item => item.id !== id);
      localStorage.setItem('items', JSON.stringify(items));
      renderItems();
      updateDisplay();
      showToast('Deleted successfully');
    }, 300);
  }
}

function toggleItem(id) {
  const item = items.find(i => i.id === id);
  if (item) {
    item.selected = !item.selected;
    localStorage.setItem('items', JSON.stringify(items));
    renderItems();
    updateDisplay();
    showToast(item.selected ? 'Added to calculation' : 'Removed from calculation');
  }
}

function selectAll() {
  const allSelected = items.every(i => i.selected);
  items.forEach(item => item.selected = !allSelected);
  localStorage.setItem('items', JSON.stringify(items));
  renderItems();
  updateDisplay();
  showToast(allSelected ? 'Deselected all' : 'Selected all');
}

function addSampleTeam() {
  const sampleData = [
    {id: Date.now()+1, role: "Frontend Developer", rate: 135, selected: true, dateAdded: "2024-01-07"},
    {id: Date.now()+2, role: "Backend Developer", rate: 140, selected: true, dateAdded: "2024-01-07"},
    {id: Date.now()+3, role: "QA Engineer", rate: 110, selected: true, dateAdded: "2024-01-07"}
  ];
  items = [...items, ...sampleData];
  localStorage.setItem('items', JSON.stringify(items));
  renderItems();
  updateDisplay();
  showToast('Sample team added!');
}

function startTimer() {
  if (!isRunning) {
    const selectedCount = items.filter(i => i.selected).length;
    if (selectedCount === 0) {
      showToast('Select at least one participant');
      return;
    }
    
    isRunning = true;
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateTimer, 1000);
    document.getElementById('startBtn').textContent = 'Running...';
    document.getElementById('startBtn').style.animation = 'neonPulse 2s infinite';
    showToast('Meeting started - Tracking costs');
  }
}

function stopTimer() {
  if (isRunning) {
    isRunning = false;
    clearInterval(timerInterval);
    elapsedTime = Date.now() - startTime;
    document.getElementById('startBtn').textContent = 'Resume';
    document.getElementById('startBtn').style.animation = 'none';
    showToast('Meeting paused');
  }
}

function resetTimer() {
  isRunning = false;
  clearInterval(timerInterval);
  elapsedTime = 0;
  currentCost = 0;
  startTime = null;
  document.getElementById('startBtn').textContent = 'Start Meeting';
  document.getElementById('startBtn').style.animation = 'none';
  updateDisplay();
  showToast('Timer reset');
}

function updateTimer() {
  const now = Date.now();
  elapsedTime = now - startTime;
  updateDisplay();
}

function updateDisplay() {
  const seconds = Math.floor(elapsedTime / 1000);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  document.getElementById('timer').textContent = 
    `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  
  const selectedItems = items.filter(i => i.selected);
  const totalHourly = selectedItems.reduce((sum, i) => sum + i.rate, 0);
  const costPerSecond = totalHourly / 3600;
  currentCost = (elapsedTime / 1000) * costPerSecond;
  
  document.getElementById('costValue').textContent = `$${currentCost.toFixed(2)}`;
  updateParticipantSummary();
}

function updateParticipantSummary() {
  const selectedItems = items.filter(i => i.selected);
  const totalHourly = selectedItems.reduce((sum, i) => sum + i.rate, 0);
  
  document.getElementById('participantCount').textContent = 
    `${selectedItems.length} participant${selectedItems.length !== 1 ? 's' : ''}`;
  document.getElementById('hourlyTotal').textContent = `$${totalHourly}/hr total`;
}

function openSettings() {
  showToast('Settings: Export data coming soon');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2000);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}