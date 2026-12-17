// Optional helpers for the existing Apps Script. This file does not install a
// trigger, select a Sheet, change a column or write any customer data.
// Call validAiroRequest before any writes. Keep the token in Script Properties.
// Use a script lock and persist requestId with each row for idempotent retries.
function validAiroRequest(data) {
  const token = PropertiesService.getScriptProperties().getProperty('AIRO_SHEET_TOKEN');
  return Boolean(token && data && data.token === token &&
    typeof data.requestId === 'string' &&
    /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(data.requestId));
}

// Pass the actual ID read back from the saved row. A missing or mismatched
// ID cannot acknowledge delivery. Do not return any other row data.
function airoReceipt(data, storedId) {
  const saved = validAiroRequest(data) && storedId === data.requestId;
  return ContentService.createTextOutput(JSON.stringify(
    saved ? {ok:true,saved:true,requestId:storedId} : {ok:false,saved:false}
  )).setMimeType(ContentService.MimeType.JSON);
}
