const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const backupManager = require('../backup-system/backupManager');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('hud')
    .setDescription('Ápice HUD — salva e restaura cargos, categorias, canais e permissões do servidor')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  async execute(interaction) {
    await backupManager.showAdminPanel(interaction);
  }
};
