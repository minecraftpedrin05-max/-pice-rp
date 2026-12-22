# Prompt para gerar o servidor

1. Copie tudo que está no bloco abaixo, preencha a parte "MEU SERVIDOR" e cole numa IA.
2. Salve a resposta num arquivo `servidor.json`.
3. No Discord: `/template arquivo:servidor.json` → confira a prévia → **Aplicar**.

O bot precisa das permissões **Gerenciar Cargos** e **Gerenciar Canais** (ou Administrador), com o cargo dele no topo da lista.

````text
Você vai gerar a estrutura de um servidor de Discord em JSON. Responda SOMENTE com o JSON, sem explicações.

MEU SERVIDOR
- Nome: Ápice RP
- Tema: roleplay (cidade de GTA RP)
- Facções/organizações: polícia, hospital, mecânica, 2 facções ilegais
- Quero também: whitelist, loja VIP, tickets de suporte, denúncias, salas de voz
- Estilo dos nomes: emoji + ┃ + nome em minúsculas (ex.: 📜┃regras)

FORMATO
{
  "nome": "Ápice RP", "slug": "apice-rp", "descricao": "até 300 caracteres",
  "secao": "gaming", "estilo": "roleplay", "declaracao": true,
  "cargos": [
    { "key": "dono", "nome": "👑 Dono", "cor": "#FFD700", "tipo": "owner", "hoist": true, "mentionable": false }
  ],
  "categorias": [
    { "nome": "📌 INFORMAÇÕES", "preset": "leitura", "canais": [
      { "nome": "📜┃regras", "tipo": "texto", "topico": "Leia antes de jogar" }
    ] }
  ]
}

REGRAS
- "tipo" do cargo: owner, admin, mod, helper, support, staff, seller, dev, partner, vip, premium, booster, creator, member, cosmetic, bot.
- "key": única, só letras minúsculas, números, - ou _.
- Ordene os cargos do mais alto para o mais baixo.
- "tipo" do canal: texto, voz, anuncios, palco, forum. ("anuncios", "palco" e "forum" exigem Comunidade ativada no Discord.)
- "preset" (em categoria ou canal): publico, leitura (todos leem, equipe escreve), vitrine (só vendas escreve), staff, gestao (dono e admin), vendas, vip, parceiros, dev, membros (só quem tem cargo), palco, mudo.
- Preset "vendas" ou "vitrine" exige cargo seller, admin ou owner. Preset "vip" exige cargo vip, premium, booster ou da equipe.
- Canal de voz pode ter "limite" (0 a 99). Canal de texto pode ter "slowmode" em segundos.
- Para um canal exclusivo de um cargo (ex.: polícia), use na categoria:
  "overwrites": [ { "alvo": "@everyone", "deny": ["ViewChannel"] }, { "alvo": "policia", "allow": ["ViewChannel","SendMessages","Connect","Speak"] }, { "alvo": "#staff", "allow": ["ViewChannel"] } ]
  onde "policia" é a "key" do cargo.
- Máximos: 60 cargos, 40 categorias, 50 canais por categoria, 250 canais no total.
````
