const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const openPixManager = require('../openpix-system/openPixManager');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('openpix')
    .setDescription('Configurar a OpenPix/Woovi como gateway de PIX (subconta com saldo isolado por servidor)')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  async execute(interaction) {
    await openPixManager.showPainel(interaction);
  }
};

