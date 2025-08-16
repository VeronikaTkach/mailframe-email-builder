export const wrapContentInTemplate = (bodyContent: string): string => {
	return `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="x-apple-disable-message-reformatting">
  <title>Email Template</title>
</head>
<body style="margin:0; padding:0; width:100%; min-width:320px; -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; background:#ffffff;">
  <center style="width:100%; table-layout:fixed; background:#ffffff;">
    <!--[if mso]>
    <table role="presentation" align="center" border="0" cellpadding="0" cellspacing="0" width="600"><tr><td>
    <![endif]-->
    <div class="email-container"
         style="width:100%; max-width:600px; min-width:320px; margin:0 auto; box-sizing:border-box; font-family:Arial, sans-serif;">
      ${bodyContent}
    </div>
    <!--[if mso]></td></tr></table><![endif]-->
  </center>
</body>
</html>`
}
