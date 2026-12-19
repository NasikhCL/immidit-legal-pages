// Static export has no server to run redirect('/privacy'), so the exported root
// becomes a plain meta-refresh page. No JavaScript involved.
import { writeFile } from 'node:fs/promises';

const html = `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="refresh" content="0; url=/privacy">
<title>immidit legal</title>
<link rel="canonical" href="/privacy">
<style>html{font-family:system-ui,sans-serif}body{padding:2rem}a{color:#285787}</style>
</head>
<body>
<p><a href="/privacy">Privacy Policy</a></p>
</body>
</html>
`;

await writeFile(new URL('../out/index.html', import.meta.url), html, 'utf8');
console.log('postbuild: wrote out/index.html -> /privacy');
