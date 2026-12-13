/** Ai.gs: zapytania do Gemini. */

function gemini(prompt, asJson) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${CFG.MODEL}:generateContent`;
  const res = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    headers: { 'x-goog-api-key': prop('GEMINI_API_KEY') },
    payload: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: asJson
        ? { responseMimeType: 'application/json', temperature: 0.2 }
        : { temperature: 0.5 },
    }),
    muteHttpExceptions: true,
  });
  if (res.getResponseCode() !== 200) {
    throw new Error('Gemini ' + res.getResponseCode() + ': ' + res.getContentText().slice(0, 200));
  }
  return JSON.parse(res.getContentText()).candidates[0].content.parts[0].text;
}

/** Aktualny czas w formacie dla promptów. */
function nowForPrompt() {
  return Utilities.formatDate(new Date(), CFG.TZ, "yyyy-MM-dd'T'HH:mm (EEEE)");
}
