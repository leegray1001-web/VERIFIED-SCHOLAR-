const qrcode = require('qrcode-terminal');
const { Client } = require('whatsapp-web.js');

const client = new Client();

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('VERIFIED SCHOLAR BOT ONLINE');
});

client.on('message', async msg => {
    const text = msg.body.toLowerCase();

    // Menu
    if (text === 'menu') {
        msg.reply(
`🎓 VERIFIED SCHOLAR

1. WAEC
2. NECO
3. JAMB
4. PIN
5. Help

Reply with a number.`
        );
    }

    // WAEC
    else if (text === '1') {
        msg.reply('📚 WAEC materials are available. Send your subject name.');
    }

    // NECO
    else if (text === '2') {
        msg.reply('📚 NECO materials are available. Send your subject name.');
    }

    // JAMB
    else if (text === '3') {
        msg.reply('📖 JAMB CBT practice coming soon.');
    }

    // PIN
    else if (text === '4') {
        msg.reply('🔑 To access premium materials, enter your PIN.');
    }

    // Help
    else if (text === '5') {
        msg.reply('📞 Contact admin: +234xxxxxxxxxx');
    }

    // Greetings
    else if (
        text === 'hi' ||
        text === 'hello' ||
        text === 'hey'
    ) {
        msg.reply('👋 Welcome to VERIFIED SCHOLAR.\nType MENU to begin.');
    }
});

client.initialize();
