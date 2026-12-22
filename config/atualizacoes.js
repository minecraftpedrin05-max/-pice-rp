'use strict';
// ═══════════════════════════════════════════════════════════════════════════
//  Histórico de atualizações do ÁPICE RP.
//
//  COMO USAR: a cada atualização, ADICIONE uma entrada NO TOPO da lista com um
//  `id` NOVO (ex.: '1.2.0'). Quando o bot reiniciar depois do deploy, ele posta
//  essa entrada em todos os servidores onde está. Se o `id` não mudar, nada é
//  enviado (reiniciar o bot não gera aviso repetido).
// ═══════════════════════════════════════════════════════════════════════════

const ATUALIZACOES = [
  {
    id: '1.0.0',
    data: '2026-12-22',
    titulo: 'Bot do Ápice RP no ar',
    itens: ['Vendas, tickets e anúncios do Ápice RP. Use **/ajuda** para ver os comandos.'],
  },
];

module.exports = { ATUALIZACOES, ULTIMA: ATUALIZACOES[0] };
