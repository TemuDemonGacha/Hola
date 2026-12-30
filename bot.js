const { Telegraf } = require('telegraf');
const fs = require('fs');
const roblox = require('roblox-js');

// Load the bot token from an environment variable
const BOT_TOKEN = process.env.BOT_TOKEN;

const bot = new Telegraf(BOT_TOKEN);

function loadAccounts(filePath) {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        const lines = data.split('\n');
        if (lines.length > 100) {
            throw new Error('File exceeds 100 lines.');
        }
        return lines.map(line => {
            const [username, password] = line.split(':');
            if (!username || !password) {
                throw new Error('Invalid format. Each line must be in username:password format.');
            }
            return { username, password };
        });
    } catch (err) {
        console.error(`Error loading accounts: ${err.message}`);
        return null;
    }
}

bot.command('check', async (ctx) => {
    const userPass = ctx.message.text.split(' ').slice(1).join(' ');
    if (!userPass) {
        ctx.reply('Usage: /check <username>:<password>');
        return;
    }

    const [username, password] = userPass.split(':');
    if (!username || !password) {
        ctx.reply('Invalid format. Usage: /check <username>:<password>');
        return;
    }

    try {
        const result = await roblox.login(username, password);
        if (result.success) {
            ctx.reply('Account can log in successfully.');
        } else {
            ctx.reply('Failed to log in. Please check the credentials.');
        }
    } catch (error) {
        console.error('Error checking Roblox login:', error);
        ctx.reply('An error occurred while checking the account.');
    }
});

bot.launch()
    .then(() => console.log('Bot is running!'))
    .catch(err => console.error('Error starting the bot:', err));
Step 3: Set Up Environment and Deploy
Create a .env file with your bot token:

BOT_TOKEN=your_actual_bot_token
