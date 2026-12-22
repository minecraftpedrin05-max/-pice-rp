const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");

const mensagem = {
  data: new SlashCommandBuilder()
    .setName("mensagem")
    .setDescription("Envia mensagem no canal (admin)")
    .addStringOption(o => o.setName("texto").setDescription("A mensagem").setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  async execute(interaction) {
    await interaction.channel.send(interaction.options.getString("texto"));
    await interaction.reply({ content: "<:positivo:1528401238197276702> Mensagem enviada!", ephemeral: true });
  }
};

// Exportando estritamente o comando de mensagem
module.exports = [mensagem];
