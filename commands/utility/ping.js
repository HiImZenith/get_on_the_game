const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder().setName('ping').setDescription('Replies with a message'),
    async execute(interaction) {
        await interaction.reply('Willis sucks')
    }
};