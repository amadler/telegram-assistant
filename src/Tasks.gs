/**
 * Tasks.gs: zadania w Google Tasks.
 * Wymaga usługi: Usługi (+) -> Google Tasks API.
 */

function addTask(chat, text) {
  Tasks.Tasks.insert({ title: text.slice(0, 500) }, '@default');
  send(chat, `✅ Dodano zadanie: <b>${esc(text.slice(0, 200))}</b>`,
    { inline_keyboard: [[{ text: '📋 Pokaż listę', callback_data: 'tk:list' }]] });
}

function openTasks() {
  const r = Tasks.Tasks.list('@default', { showCompleted: false, maxResults: 30 });
  return (r.items || []).filter(t => t.title && t.title.trim());
}

function tasksView() {
  const tasks = openTasks().slice(0, 15);
  if (!tasks.length) {
    return {
      text: '🎉 Brak otwartych zadań.',
      markup: { inline_keyboard: [[{ text: '🗂 Zrobione', callback_data: 'tk:doneList' }]] },
    };
  }
  const lines = tasks.map(t => '• ' + esc(t.title) + (t.due ? '  <i>(do ' + t.due.slice(0, 10) + ')</i>' : ''));
  const rows = tasks.map(t => [{ text: '✅ ' + t.title.slice(0, 40), callback_data: 'tk:done:' + t.id }]);
  rows.push([
    { text: '🔄 Odśwież', callback_data: 'tk:list' },
    { text: '🗂 Zrobione', callback_data: 'tk:doneList' },
  ]);
  return {
    text: `📋 <b>Otwarte zadania (${tasks.length})</b>\n${lines.join('\n')}\n\nKliknij zadanie, aby je zamknąć.`,
    markup: { inline_keyboard: rows },
  };
}

function doneView() {
  const r = Tasks.Tasks.list('@default', { showCompleted: true, showHidden: true, maxResults: 100 });
  const done = (r.items || [])
    .filter(t => t.status === 'completed' && t.title && t.title.trim())
    .sort((a, b) => (b.completed || '').localeCompare(a.completed || ''))
    .slice(0, 5);
  const rows = done.map(t => [{ text: '↩️ ' + t.title.slice(0, 40), callback_data: 'tk:open:' + t.id }]);
  rows.push([{ text: '⬅️ Otwarte zadania', callback_data: 'tk:list' }]);
  return {
    text: done.length
      ? '🗂 <b>Ostatnio zamknięte</b>\nKliknij, aby otworzyć ponownie.'
      : '🗂 Brak zamkniętych zadań.',
    markup: { inline_keyboard: rows },
  };
}

/** Przyciski "tk:<akcja>[:<id>]". */
function handleTaskCallback(chat, parts, cq) {
  const action = parts[0];
  const id = parts[1];
  const mid = cq.message.message_id;
  if (action === 'done') {
    Tasks.Tasks.patch({ status: 'completed' }, '@default', id);
    showView(chat, tasksView(), mid);
  } else if (action === 'open') {
    Tasks.Tasks.patch({ status: 'needsAction', completed: null }, '@default', id);
    showView(chat, doneView(), mid);
  } else if (action === 'list') {
    showView(chat, tasksView(), mid);
  } else if (action === 'doneList') {
    showView(chat, doneView(), mid);
  }
}
