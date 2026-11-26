// Carta do dia: 22 arcanos maiores + 56 menores. [nome, palavras-chave, ponto de atenção]
window.TAROT = (() => {
  const maiores = [
    ['O Louco', 'começo · coragem · leveza', 'Dê o primeiro passo, mas olhe onde pisa.'],
    ['O Mago', 'iniciativa · foco · recursos', 'Você já tem o que precisa. Use antes de buscar mais.'],
    ['A Sacerdotisa', 'intuição · silêncio · estudo', 'Nem tudo precisa ser dito hoje. Observe.'],
    ['A Imperatriz', 'cuidado · abundância · corpo', 'Alimente-se bem e cuide do seu espaço.'],
    ['O Imperador', 'estrutura · disciplina · limites', 'Siga o plano mesmo sem vontade.'],
    ['O Hierofante', 'tradição · mestres · método', 'Peça orientação a quem já trilhou o caminho.'],
    ['Os Enamorados', 'escolha · valores · alinhamento', 'Escolha o que combina com quem você quer ser.'],
    ['O Carro', 'direção · avanço · vontade', 'Segure as rédeas: foco em um destino só.'],
    ['A Força', 'paciência · coragem gentil · autocontrole', 'Firmeza sem dureza com você.'],
    ['O Eremita', 'reflexão · solitude · sabedoria', 'Um tempo a sós vai clarear as ideias.'],
    ['A Roda da Fortuna', 'ciclos · mudança · oportunidade', 'O que mudar hoje pode abrir uma porta.'],
    ['A Justiça', 'equilíbrio · verdade · consequência', 'Honestidade nas contas, nas horas e nas promessas.'],
    ['O Enforcado', 'pausa · novo ângulo · entrega', 'Travou? Mude o ponto de vista antes de forçar.'],
    ['A Morte', 'fim de ciclo · transformação · espaço', 'Deixe ir o que já cumpriu o seu papel.'],
    ['A Temperança', 'moderação · ritmo · cura', 'Doses pequenas e constantes vencem os excessos.'],
    ['O Diabo', 'apegos · impulsos · padrões', 'Repare no hábito que te prende. Uma escolha diferente basta.'],
    ['A Torre', 'ruptura · revelação · reconstrução', 'Imprevistos acontecem. Respire e reorganize.'],
    ['A Estrela', 'esperança · renovação · inspiração', 'Lembre por que você começou.'],
    ['A Lua', 'incerteza · sonhos · inconsciente', 'Medo não é fato. Confira antes de concluir.'],
    ['O Sol', 'clareza · vitalidade · sucesso', 'Comemore uma conquista, por menor que seja.'],
    ['O Julgamento', 'despertar · balanço · chamado', 'Revise o caminho e escute o que te chama.'],
    ['O Mundo', 'conclusão · integração · realização', 'Feche bem um ciclo antes de abrir outro.'],
  ];
  const naipes = {
    paus: {nome:'Paus', tema:'energia e ação'},
    copas: {nome:'Copas', tema:'emoções e vínculos'},
    espadas: {nome:'Espadas', tema:'mente e decisões'},
    ouros: {nome:'Ouros', tema:'dinheiro, corpo e rotina'},
  };
  const nomes = ['Ás','Dois','Três','Quatro','Cinco','Seis','Sete','Oito','Nove','Dez','Valete','Cavaleiro','Rainha','Rei'];
  const menores = {
    paus: [
      ['faísca · criação · impulso', 'Comece algo agora, nem que sejam 10 minutos.'],
      ['planejamento · visão · escolha', 'Defina o próximo passo antes de sair correndo.'],
      ['expansão · progresso · espera ativa', 'O que você plantou está andando. Continue.'],
      ['celebração · estabilidade · casa', 'Reconheça o que já construiu.'],
      ['competição · atrito · treino', 'Discussões gastam energia. Escolha suas batalhas.'],
      ['vitória · reconhecimento · confiança', 'Aceite o elogio sem diminuir o esforço.'],
      ['defesa · persistência · posição', 'Mantenha seus limites com calma.'],
      ['rapidez · movimento · notícias', 'As coisas aceleram. Anote tudo para não perder nada.'],
      ['resiliência · último esforço · cautela', 'Você está quase lá. Descanse o suficiente.'],
      ['sobrecarga · responsabilidade · peso', 'Delegue ou corte uma tarefa hoje.'],
      ['curiosidade · entusiasmo · ideias', 'Explore, mas termine uma coisa antes da próxima.'],
      ['aventura · impulso · coragem', 'Ação sim, pressa não.'],
      ['carisma · confiança · calor', 'Sua energia contagia. Use a seu favor.'],
      ['liderança · visão · iniciativa', 'Decida com o futuro em mente.'],
    ],
    copas: [
      ['afeto · abertura · recomeço emocional', 'Deixe-se sentir sem julgar.'],
      ['parceria · conexão · reciprocidade', 'Uma boa conversa pode mudar o dia.'],
      ['amizade · alegria · comunidade', 'Divida uma vitória com alguém.'],
      ['apatia · introspecção · reavaliação', 'Repare no que já está oferecido a você.'],
      ['perda · luto · aprendizado', 'Olhe também para o que ainda está de pé.'],
      ['memória · nostalgia · gentileza', 'Bom lembrar, sem morar no passado.'],
      ['ilusões · muitas opções · fantasia', 'Escolha uma opção real, não a mais bonita.'],
      ['partida · busca · desapego', 'Tudo bem sair do que não te nutre mais.'],
      ['satisfação · gratidão · desejo', 'Anote uma coisa boa de hoje.'],
      ['harmonia · pertencimento · plenitude', 'Valorize quem está perto.'],
      ['sensibilidade · mensagem · criatividade', 'Uma ideia leve pode surgir. Anote.'],
      ['romantismo · convite · idealismo', 'Siga o coração com os pés no chão.'],
      ['empatia · acolhimento · intuição', 'Acolha a si antes de acolher os outros.'],
      ['equilíbrio emocional · maturidade · calma', 'Responda, não reaja.'],
    ],
    espadas: [
      ['clareza · verdade · ideia nova', 'Escreva o que você pensa. Fica mais claro.'],
      ['impasse · indecisão · trégua', 'Falta informação? Busque antes de decidir.'],
      ['mágoa · sinceridade · cura', 'Nomear a dor ajuda a passar.'],
      ['descanso · recuperação · pausa', 'Pausa também é produtividade.'],
      ['conflito · orgulho · custo', 'Ganhar a discussão vale o preço?'],
      ['transição · seguir em frente · alívio', 'Mudança aos poucos ainda é mudança.'],
      ['estratégia · discrição · atalhos', 'Cuidado com atalhos que viram retrabalho.'],
      ['limitação · autossabotagem · saída', 'A saída existe. Liste três opções.'],
      ['ansiedade · noites longas · preocupação', 'Antes de dormir, tire os pensamentos da cabeça e passe para o papel.'],
      ['fim doloroso · limite · virada', 'Chegou ao fundo? Daqui só dá para subir.'],
      ['vigilância · estudo · curiosidade mental', 'Revise o conteúdo de ontem antes do novo.'],
      ['ação rápida · ambição · ímpeto', 'Pense duas vezes antes de responder.'],
      ['objetividade · limites · independência', 'Diga não com clareza e gentileza.'],
      ['razão · autoridade · julgamento', 'Decida pelos dados, não pelo humor.'],
    ],
    ouros: [
      ['oportunidade · semente · prosperidade', 'Uma pequena economia hoje conta.'],
      ['malabarismo · adaptação · prioridades', 'Muitas bolas no ar: escolha as três que não podem cair.'],
      ['trabalho em equipe · técnica · aprendizado', 'Peça feedback do seu trabalho.'],
      ['controle · segurança · apego', 'Guarde, mas sem se privar do essencial.'],
      ['aperto · dificuldade · ajuda', 'Peça ajuda. Você não precisa resolver tudo só.'],
      ['troca · generosidade · equilíbrio', 'Dar e receber na medida certa.'],
      ['paciência · cultivo · avaliação', 'Resultados lentos ainda são resultados.'],
      ['dedicação · repetição · maestria', 'Mais uma rodada de questões. É assim que se aprende.'],
      ['autonomia · conforto · conquista', 'Aproveite algo que você mesmo conquistou.'],
      ['legado · estabilidade · longo prazo', 'Pense em quem você será daqui a 5 anos.'],
      ['estudo · metas práticas · novidade', 'Transforme o objetivo em tarefa com data.'],
      ['constância · método · rotina', 'Devagar e sempre. Marque o hábito de hoje.'],
      ['cuidado prático · conforto · nutrição', 'Água, comida de verdade e quarto em ordem.'],
      ['segurança · gestão · prosperidade', 'Olhe suas contas com calma e sem culpa.'],
    ],
  };
  const all = maiores.map((c, i) => ({nome:c[0], chaves:c[1], atencao:c[2], arcano:'maior', numero:i}));
  Object.keys(naipes).forEach(k => menores[k].forEach((c, i) => all.push({
    nome: nomes[i] + ' de ' + naipes[k].nome, chaves: c[0], atencao: c[1], arcano: 'menor', naipe: k, tema: naipes[k].tema, numero: i + 1,
  })));
  // Escolha estável por data: o mesmo dia mostra sempre a mesma carta
  function doDia(ymd) {
    let h = 2166136261;
    for (const ch of 'bussola:' + ymd) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
    return all[(h >>> 0) % all.length];
  }
  return {all, doDia};
})();
