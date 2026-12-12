// Keep other projects' cached browser versions when installing this one.
const {execFileSync} = require('node:child_process');
const cli = require('node:path').resolve(require.resolve('playwright/package.json'), '../cli.js');
execFileSync(process.execPath, [cli, 'install', 'chromium', '--only-shell'], {
  stdio: 'inherit',
  env: {...process.env, PLAYWRIGHT_SKIP_BROWSER_GC: '1'},
});
