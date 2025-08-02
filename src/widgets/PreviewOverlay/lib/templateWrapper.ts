export const wrapContentInTemplate = (bodyContent: string): string => {
	return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Email Template</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      overflow-x: hidden;
      overflow-y: hidden;
    }
    .email-container {
      display: flex;
      width: 600px;
      margin: 0 auto;
      font-family: Arial, sans-serif;
      transition: transform 0.3s ease, width 0.3s ease-in-out;
    }
    @media only screen and (max-width: 600px) {
      .email-container {
        width: 100% !important;
      }
    }
  </style>
</head>
<body>
  <div class="email-container">
    ${bodyContent}
  </div>
</body>
</html>`
}
