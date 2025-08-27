function doGet(e) {
  var ss = SpreadsheetApp.openById("1_o8S3rUxRPXNtJZcEuzvaHfQldxLbzMCeqLlDMBUp0o");
  var sheet = ss.getSheetByName("Hoja1");
  var range = sheet.getDataRange();
  var values = range.getValues();
  var headers = values.shift();
  var data = values.map(function(row) {
    var obj = {};
    headers.forEach(function(header, i) {
      obj[header] = row[i];
    });
    return obj;
  });
  // Codifica el JSON como base64 para evitar problemas de caracteres
  var json = JSON.stringify(data);
  var encoded = Utilities.base64Encode(json);
  // Devuelve una página HTML con un script que redirige y pasa los datos por la URL
  var html = '<script>window.location.href = "' + (e.parameter.redirect || '/') + '?data=' + encoded + '";</script>';
  return HtmlService.createHtmlOutput(html);
}
