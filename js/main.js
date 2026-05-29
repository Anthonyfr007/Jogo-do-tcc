import config from './config.js'; // importa a configuração completa do Phaser

// Lê o parâmetro 'fase' da query string da URL (ex: gema.html?fase=3)
const params = new URLSearchParams(window.location.search);

window.FASE_INICIAL = parseInt(params.get('fase')) || 1;

new Phaser.Game(config);