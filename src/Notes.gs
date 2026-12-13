/** Notes.gs: notatki dopisywane do dokumentu Google Docs. */

function getNotesDoc() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('NOTES_DOC_ID');
  if (id) {
    try { return DocumentApp.openById(id); } catch (e) { /* dokument usunięty, utworzymy nowy */ }
  }
  const doc = DocumentApp.create('Notatki z Telegrama');
  props.setProperty('NOTES_DOC_ID', doc.getId());
  return doc;
}

function addNote(chat, text) {
  const doc = getNotesDoc();
  const url = doc.getUrl();
  const stamp = Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd HH:mm');
  const p = doc.getBody().appendParagraph('');
  p.appendText(stamp + '  ').setBold(true);
  p.appendText(text).setBold(false);
  doc.saveAndClose();
  send(chat, '📝 Zapisano notatkę.', { inline_keyboard: [[{ text: '📄 Otwórz dokument', url: url }]] });
}

function showNotes(chat) {
  const doc = getNotesDoc();
  const last = doc.getBody().getParagraphs()
    .map(p => p.getText().trim())
    .filter(t => t)
    .slice(-5);
  if (!last.length) { send(chat, '📭 Brak notatek.'); return; }
  send(chat, '📝 <b>Ostatnie notatki</b>\n\n' + last.map(esc).join('\n\n'),
    { inline_keyboard: [[{ text: '📄 Otwórz dokument', url: doc.getUrl() }]] });
}
