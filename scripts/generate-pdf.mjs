// Generates public/<PDF_NAME>.pdf from the built site using headless Chrome/Edge.
// Usage: npm run pdf   (re-run and commit the PDF whenever the resume content changes)
import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';
import { preview } from 'vite';

// Keep in sync with RESUME_FILE_NAME in src/App.jsx
const PDF_NAME = 'Sachin-Yadav-Full-Stack-Engineer-Resume';
const PORT = 4179;

const browserCandidates = [
   process.env.CHROME_PATH,
   'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
   'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
   'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
   'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
   '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
   '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
   '/usr/bin/google-chrome',
   '/usr/bin/chromium',
   '/usr/bin/chromium-browser',
   '/usr/bin/microsoft-edge',
].filter(Boolean);

const browser = browserCandidates.find((p) => existsSync(p));
if (!browser) {
   console.error('Chrome or Edge not found. Set CHROME_PATH to your browser executable.');
   process.exit(1);
}

const outFile = resolve('public', `${PDF_NAME}.pdf`);
const profileDir = mkdtempSync(join(tmpdir(), 'resume-pdf-'));
const server = await preview({ preview: { port: PORT, strictPort: true } });

try {
   // Must be async: the preview server runs in this process and has to keep serving the browser.
   await promisify(execFile)(
      browser,
      [
         '--headless=new',
         '--disable-gpu',
         '--no-pdf-header-footer',
         `--user-data-dir=${profileDir}`,
         `--print-to-pdf=${outFile}`,
         `http://localhost:${PORT}/`,
      ],
      { timeout: 60000 }
   );
   console.log(`Created ${outFile} (${Math.round(statSync(outFile).size / 1024)} KB)`);
} finally {
   await new Promise((done) => server.httpServer.close(done));
   rmSync(profileDir, { recursive: true, force: true });
}
