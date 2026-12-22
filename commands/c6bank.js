const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const c6BankManager = require('../c6-system/c6BankManager');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('c6bank')
    .setDescription('Configurar o C6 Bank como gateway de PIX (alternativo ao Mercado Pago e Efi Bank)')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  async execute(interaction) {
    await c6BankManager.showPainel(interaction);
  }
};
