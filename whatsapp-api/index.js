const express = require('express');
const cors = require('cors');
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const app = express();
app.use(cors());
app.use(express.json());

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});

let isReady = false;

client.on('qr', (qr) => {
    console.log('\n==== ESCANEIE O QR CODE COM SEU WHATSAPP ====');
    qrcode.generate(qr, { small: true });
    console.log('Use seu celular ou um número de testes para ler o QR Code acima.');
});

client.on('ready', () => {
    console.log('\n✅ Servidor do WhatsApp Conectado com Sucesso! Pronto para enviar mensagens.');
    isReady = true;
});

client.on('auth_failure', msg => {
    console.error('Falha na autenticação', msg);
});

// Endpoint para enviar mensagens
app.post('/send', async (req, res) => {
    try {
        if (!isReady) {
            return res.status(503).json({ error: 'WhatsApp ainda não está pronto. Escaneie o QR Code no terminal.' });
        }

        const { number, message } = req.body;

        if (!number || !message) {
            return res.status(400).json({ error: 'Faltando number ou message no corpo da requisição.' });
        }

        // Limpar o número
        const cleanNumber = number.replace(/\D/g, '');
        
        // Verifica se o número existe e formata pro padrão do WhatsApp (resolve o problema do 9º dígito no Brasil)
        const numberId = await client.getNumberId(cleanNumber);
        
        if (!numberId) {
            console.error(`Número não encontrado no WhatsApp: ${cleanNumber}`);
            return res.status(404).json({ error: 'O número não está registrado no WhatsApp.' });
        }

        await client.sendMessage(numberId._serialized, message);
        console.log(`✅ Mensagem enviada com sucesso para ${cleanNumber} (${numberId._serialized})`);
        
        res.status(200).json({ success: true, message: 'Mensagem enviada!' });
    } catch (error) {
        console.error('Erro ao enviar:', error);
        res.status(500).json({ error: 'Falha ao enviar mensagem.' });
    }
});

client.initialize();

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`🚀 API do WhatsApp rodando na porta ${PORT}`);
    console.log('Iniciando navegador do WhatsApp Web em background...');
});
