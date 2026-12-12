const {join} = require('node:path');
const {video} = require('../scripts/video.cjs');
video(join(__dirname, 'index.html'), join(__dirname, 'Checkout.mp4'))
  .catch(e => {console.error(e); process.exitCode = 1;});
