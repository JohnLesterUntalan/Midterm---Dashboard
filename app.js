// --- Live Server Monitor Engine (Refactored + Custom Naming) ---

const Events = require('events');
const FileSys = require('fs');
const renderModule = require('./dashboardHelper');

const alertBus = new Events.EventEmitter();
let tickCount = 0;

const PING_FILE = 'H:\\python\\midterm\\dashboard\\server_ping.txt';
const HTML_OUT = 'H:\\python\\midterm\\dashboard\\dashboard.html';

console.log('--- Live Server Monitor Engine Started ---');

const intervalHandle = setInterval(() => {
    tickCount += 1;

    FileSys.appendFileSync(
        PING_FILE,
        `[${new Date().toISOString()}] tracking tick ${tickCount}/3\n`,
        'utf8'
    );

    console.log('Tick stored -> ' + tickCount);

    if (tickCount === 3) {
        clearInterval(intervalHandle);
        alertBus.emit('generate_report');
    }
}, 2000);

alertBus.on('generate_report', () => {
    console.log('--- generate_report fired ---');

    const pingText = FileSys.readFileSync(PING_FILE, 'utf8');
    console.log('Read-back from server_ping.txt:\n' + pingText);

    // Build base dashboard and inject verification log.
    let pageHTML = renderModule();

    const injectedBlock = `\n\n<section style="max-width:920px; margin:0 auto; padding:14px 18px; color:#bfffe8; background:#08101f; border:1px solid rgba(46,230,166,0.35); border-radius:12px;">
  <h3 style="margin:0 0 10px; font-size:16px; color:#00ffd5;">Verification Output</h3>
  <div style="font-size:12.5px; line-height:1.3;">
    <strong style="color:#ffffff;">Captured Text:</strong>
  </div>
  <pre style="margin:10px 0 0; white-space:pre-wrap; word-break:break-word; font-size:12px;">${pingText.replace(/</g, '<')}</pre>
</section>`;

    if (pageHTML.includes('</body>')) {
        pageHTML = pageHTML.replace('</body>', injectedBlock + '\n</body>');
    } else {
        pageHTML += injectedBlock;
    }

    FileSys.writeFileSync(HTML_OUT, pageHTML, 'utf8');
    console.log('dashboard.html updated successfully.');
});

