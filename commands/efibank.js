const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const efiBankManager = require('../efi-system/efiBankManager');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('efibank')
    .setDescription('Configurar o Efi Bank como gateway de PIX (alternativo ao Mercado Pago)')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  async execute(interaction) {
    await efiBankManager.showPainel(interaction);
  }
};
