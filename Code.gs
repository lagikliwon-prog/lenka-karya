function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('LensaKarya AI — Studio Olah Visual & Dokumen Digital')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0');
}

function getServerConfig() {
  const props = PropertiesService.getScriptProperties();
  return {
    appName: 'LensaKarya AI',
    timezone: 'Asia/Jakarta',
    hasServerKey: Boolean(props.getProperty('GEMINI_API_KEY'))
  };
}
