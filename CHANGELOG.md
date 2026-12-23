# Histórico de versões

Gerado do Git por `node scripts/build-changelog.mjs` (nunca editar à mão). Cada linha é um commit publicado; a data é a do commit.

## 2.119.0 — 2026-12-22
- Avisos no Teams e no Slack: canais configurados pelo Administrador, fila no banco e funcao chat-notify

## 2.118.0 — 2026-12-22
- Previsao de entrega por simulacao, projetos-modelo e valor entregue em 90 dias; correcoes de acessibilidade e de largura no celular

## 2.115.0 — 2026-12-22
- Importacao de Jira, Azure DevOps, Trello e MS Project; correcoes de seguranca e de tela; bateria com acompanhamento

## 2.114.1 — 2026-12-22
- Link de status usa os cards quando nao ha cronograma, sem afirmar entregas em dia sem dados; endereco revogado sai da caixa

## 2.114.0 — 2026-12-22
- Link de status somente leitura para cliente e diretoria, com validade e revogacao

## 2.113.21 — 2026-11-29
- Seguranca: atalhos de uma letra removidos; Ctrl+K nao abre sobre a tela de entrada nem sobre outra janela

## 2.113.20 — 2026-11-29
- Janelas: cabecalho fixo nao cobre mais o conteudo (top -24px); janela de sessao com cronometro no titulo e sem rolar sozinha

## 2.113.19 — 2026-11-29
- Seguranca: atalhos de uma letra nao agem com tela de entrada ou janela aberta e nao exibem a tecla digitada; foco no campo de e-mail; aviso de instalar nao cobre a entrada

## 2.113.18 — 2026-11-27
- Retrabalho: voltas por etapa de origem e tempo por etapa no cartao, selo voltou N vezes, bloco no Controle de Cards e coluna na exportacao

## 2.113.17 — 2026-11-26
- Proximo passo no card de Bug e no formulario; entregas por dia no grafico do Kanban (dia sob a barra e lista ao clicar)

## 2.113.16 — 2026-11-26
- Correcao Automatica: configuracao Execucao Sozinha marcada como Proxima Fase, desligada, sem gravar nem executar

## 2.113.15 — 2026-11-26
- US-010 botao Enviar comentario sem fechar o cartao; Correcao Automatica por quadro (ligada/publicacao), primeiro contato (--take) e selo no cartao

## 2.113.14 — 2026-11-26
- Kanban: filtros Sprint e Tipo acima das colunas, limite conta todos; US-009 comentario recente primeiro; US-008 titulo de anexos abre a escolha; correcao automatica so Bug em Em andamento

## 2.113.13 — 2026-11-21
- Colunas do Controle de Cards: uma so fonte da ordem; arrastar o titulo na tabela atualiza o painel

## 2.113.12 — 2026-11-21
- Controle de Cards: botao Colunas vira Concluir com o painel aberto, salvamento automatico avisado, Esc fecha

## 2.113.11 — 2026-11-21
- Controle de Cards em duas abas: Cards (filtros, numeros, pizza, quadro e lista sob os mesmos filtros) e Evolucao das Entregas (filtros proprios)

## 2.113.10 — 2026-11-21
- Controle de Cards: colunas marcadas se arrastam para mudar a ordem, sem botoes de seta; Alt+setas no teclado

## 2.113.9 — 2026-11-20
- Controle de Cards: Colunas e Exportar no cartao da lista, painel de colunas acima da tabela

## 2.113.8 — 2026-11-20
- Controle de Cards: grade de filtros alinhada, Periodo agrupado com sprint por projeto, opcao Tudo no lugar de Incluir concluidos, ordem das colunas com setas

## 2.113.7 — 2026-11-20
- Controle de Cards: filtro Periodo (sprint, ultimos 15/30/90 dias, mes), cartao Concluidos, linha de escopo e Evolucao das entregas (por sprint, semana, mes) com transbordo e como corrigir

## 2.113.6 — 2026-11-20
- Controle de Cards: colunas a escolha (botao Colunas, coluna Tipo, Restaurar Padrao); chave pmo_cc_cols_v1 no mapa de dados

## 2.113.5 — 2026-11-20
- Teste do Controle de Cards atualizado para o conjunto unico de filtros
- Controle de Cards: um so conjunto de filtros (lista, numeros, pizza, quadro, exportacao) e seletores em cascata com contagem

## 2.113.4 — 2026-11-20
- Filtro por tipo (Bug, Historia, Tarefa, Epico) no Backlog, Kanban e Controle de Cards, com contagem; teste test:kind

## 2.113.3 — 2026-11-20
- Cartao: lista de anexos junto do comentario e do clipe (US-008); read-bugs segue sem prints se o token nao le as chaves

## 2.113.2 — 2026-11-20
- Seguranca: teste de injecao de script (test:xss); corrige nome sem escape no Dashboard e avisos (T.show) que montavam HTML com qualquer texto

## 2.113.1 — 2026-11-20
- Corrige biblioteca do Supabase escondida pelo .vercelignore: pasta vendor/supabase-js, regra ancorada, check-public confere vendor

## 2.113.0 — 2026-11-20
- Seguranca: bibliotecas de terceiros e fontes copiadas para o app (versao fixa, sem CDN), politica de conteudo fechada, teste do pacote publico; corrige modulo do Rascunho quebrado no pacote

## 2.112.0 — 2026-11-18
- Estrutura segura 8: regras gerais da IA, Estimar pontos e Rascunho de documentos calculados no servidor

## 2.111.0 — 2026-11-18
- Central de Relatorios: agrupadores e calculo escolhidos na hora

## 2.110.0 — 2026-11-18
- Estrutura segura 7: Bussola e instrucoes da IA (cofre Prompts) calculadas no servidor

## 2.109.0 — 2026-11-18
- Estrutura segura 6: Dr. PMO (analise e instrucao da IA) calculado no servidor

## 2.108.3 — 2026-11-18
- Piloto da inteligencia no servidor religado com a correcao do cliente Intel

## 2.108.2 — 2026-11-18
- Intel: sem sessao nao conta como falha, falha tenta de novo, chave curta no cache, motivo no console; piloto segue desligado

## 2.108.1 — 2026-11-18
- Piloto da inteligencia no servidor desligado: paineis de gestao voltam a calcular no navegador

## 2.108.0 — 2026-11-18
- Estrutura segura 5: carga do time (WorkloadCalc) no servidor; Intel so herda resultado anterior com stale (corrige risco de mostrar plano de outra pessoa)

## 2.107.2 — 2026-11-18
- Controle de Cards: numeros, pizza e lista respondem ao mesmo filtro; quadro destaca a selecao; Limpar Filtros

## 2.107.1 — 2026-11-18
- Intel: redesenho adiado em vez de descartado; Central de Decisoes volta a mostrar o resultado final

## 2.107.0 — 2026-11-18
- Estrutura segura 4: plano de capacidade (allocPlan) calculado no servidor; troca por funcao no pacote publico

## 2.106.1 — 2026-11-18
- Estrutura segura 3: piloto ligado - Central de Decisoes calculada no servidor; Intel guarda ultima resposta e trava laco

## 2.106.0 — 2026-11-17
- Estrutura segura 2: base da inteligencia no servidor (funcao intel, gerador, cliente, paridade); piloto Central de Decisoes desligado ate publicar a funcao

## 2.105.0 — 2026-11-17
- Estrutura segura 1: pacote publico minificado (dist), Vercel publica so dist, novos cabecalhos de seguranca

## 2.104.2 — 2026-11-17
- Controle de Cards: filtros antes do quadro Quem esta com que

## 2.104.1 — 2026-11-17
- Teste do Controle de Cards acompanha a API atual
- Central de Relatorios: fluxo dos cards (tempo na etapa, aberto, devolucoes, alerta)

## 2.104.0 — 2026-11-17
- Controle de Cards: pizza por situacao e quadro responsavel x situacao, numeros compactos

## 2.103.1 — 2026-11-17
- Controle de Cards: exportar a lista filtrada em Excel e CSV com dias por etapa

## 2.103.0 — 2026-11-17
- Controle de Cards: todos os cards abertos de todos os projetos, por que, tempo em cada etapa, leitura e previsao

## 2.102.1 — 2026-11-15
- Demonstracao nunca aparece com conta na nuvem (listas e paineis)

## 2.102.0 — 2026-11-15
- Central de Decisoes tambem na Diretoria e na Visao do PMO; cartoes dessas telas descem ao detalhe

## 2.101.0 — 2026-11-15
- Dados do portfolio carregados de todos os projetos; Central de Decisoes preditiva no Painel do Gerente; cabecalho dentro da tela

## 2.100.3 — 2026-11-15
- Capacidade por projeto: sem receptor onde estao os cards vira decisao critica; risco de ponto unico de falha identificado e registravel; janela de transferir explica

## 2.100.2 — 2026-11-15
- Painel do Gerente: cartoes descem ate o detalhe (quem, onde, o que fazer); falta de capacidade conta como decisao critica; tabelas alinhadas e contidas no cartao

## 2.100.0 — 2026-11-15
- Colunas arrastaveis em todas as tabelas; sem quem receba o sistema traduz em falta de capacidade e alerta a diretoria; datas nao quebram

## 2.99.1 — 2026-11-15
- Filtro de sprint do Kanban: a sprint ativa aparece uma vez so

## 2.99.0 — 2026-11-15
- Colaborador so com conta (banco e telas), importacao de equipe por conta, assistente sem nomes soltos, ciclo do banco em projeto descartavel

## 2.98.5 — 2026-11-15
- Titulos e cabecalhos curtos: relatorios, tabelas, paginas e menu

## 2.98.3 — 2026-11-15
- Painel do Gerente: decisoes sugeridas com plano e botao, so pessoas com conta, nomes parecidos apontados, colunas arrastaveis; regra informacao que decide

## 2.98.2 — 2026-11-15
- Menu: um so grupo de relatorios (Relatorio Executivo na Central), grupo Portfolio; Diagnostico - Dr PMO

## 2.98.0 — 2026-11-15
- Gerencias: Painel Executivo e Painel do Gerente de Projetos; Meu Time em Todos os Projetos e transferencia de atividades entre pessoas

## 2.97.0 — 2026-11-15
- Diagnostico de Documentos como porta unica: transformar em projeto, aplicar ao aberto ou descartar tudo; Raio-X so em lote; titulos de janelas destacados

## 2.96.0 — 2026-11-15
- Alertas com saida em todo o sistema: Visao do PMO, Estimado x Real, orcamento, WBS, escopo; plano de correcao para sobrealocacao; menu Visao da Diretoria e Governanca do Portfolio

## 2.95.0 — 2026-11-14
- Farol Equipe considera carga calculada e sobrealocacao entre projetos; analise da diretoria leva os fatos e a mitigacao; alertas do Dashboard com Como corrigir

## 2.94.2 — 2026-11-14
- Menu do quadro: Arquivos e demais telas do quadro mantem Quadros / Kanban aberto

## 2.94.1 — 2026-11-14
- Modo Kanban continuo descrito com a regra de sprint do quadro

## 2.94.0 — 2026-11-14
- Logs: quem alterou em negrito com fundo proprio (pessoa) e neutro (sistema), no card, nas horas e na trilha

## 2.93.0 — 2026-11-14
- Kanban so da sprint ativa e card sem sprint nao se movimenta; relatorios de todos ou de projetos escolhidos

## 2.92.0 — 2026-11-14
- Central de Relatorios (padroes agrupados, modelos e atalhos) e Construtor em Configuracoes; contraste da metodologia no tema Cinza

## 2.91.0 — 2026-11-14
- Telas unificadas (Diagnostico de Documentos, Diretoria, Visao do PMO) e grafico da sprint sem sobrepor os botoes do Kanban

## 2.90.0 — 2026-11-14
- Visao do PMO: quadro Estimado x Real por projeto

## 2.89.0 — 2026-11-14
- Sistemico x Real (itens 8 a 12) e correcao dos bugs do Kanban: excluir anexo, criar item pai no combo, texto levado ao trocar para Bug, equipe relida, resumo uma vez por login

## 2.88.0 — 2026-11-12
- Sistemico x Real (itens 1 a 7): leitura da sprint, custo pelas horas, prontidao da linha de base, impedimentos, decisoes, riscos e partes interessadas

## 2.87.1 — 2026-11-12
- Sistemico x Real: horas sugeridas viram estimativa (so confirmar vira apontado), painel Estimado x Apontado por card, WBS esperado x real sempre visivel

## 2.87.0 — 2026-11-12
- Automatico primeiro (Fase 1): horas sugeridas, sugestoes no cartao, WBS automatica, rascunho de risco e historico de estimativas; ciclo ampliado

## 2.86.0 — 2026-11-12
- Burnout Radar com carga calculada pelo sistema (sem lancar percentual); botoes de acao sempre no cabecalho das janelas

## 2.85.0 — 2026-11-11
- Revisao da sprint por pessoa; epico em card concluido sem responsavel; progresso do epico no Kanban e no Backlog

## 2.84.0 — 2026-11-11
- Epico (nivel acima da Historia) com progresso e Backlog agrupado; ciclos de teste de conflito entre regras; corrige epico como card sem responsavel e bug ligado a epico

## 2.83.4 — 2026-11-10
- Meus Indicadores: velocidade e tempo ate concluir usam a mesma regra de entrega; pontos so quando todos os cards tem ponto

## 2.83.3 — 2026-11-10
- Entrega concluida e de quem levou a correcao definitiva a Em revisao (so passos para frente)

## 2.83.2 — 2026-11-10
- Meus Indicadores: entrega concluida conta para quem pegou o card ou o levou a revisao

## 2.83.1 — 2026-11-10
- Descricao e comentario do cartao podem ser expandidos na vertical

## 2.83.0 — 2026-11-10
- Comentario dentro do campo, so de inclusao (banco recusa editar/apagar), descricao e comentario do mesmo tamanho, evidencias em icone

## 2.82.0 — 2026-11-10
- Comentario logo abaixo da descricao, ultimos comentarios a vista e janela de motivo ao devolver o card

## 2.81.1 — 2026-11-10
- Changelog das versoes 2.77 a 2.81
- Bug novo entra na ultima posicao da fila

## 2.81.0 — 2026-11-09
- Backlog ordenado pela prioridade dos bugs; Automacoes e Personalizar no celular; renovacao de sessao guardada no navegador

## 2.80.4 — 2026-11-09
- Grafico da sprint ocupa todo o espaco livre a direita em tela larga, com dias no eixo

## 2.80.3 — 2026-11-09
- Mini grafico na linha do seletor de sprint; cronometro de sessao muda de cor tambem para o administrador

## 2.80.2 — 2026-11-09
- Historico sempre com o registro Card criado; cabecalho das colunas do Kanban fixo ao rolar

## 2.80.1 — 2026-11-09
- Renovar sessao: botao Fechar e Esc; grafico da sprint vira mini grafico na linha da faixa

## 2.80.0 — 2026-11-09
- Kanban: grafico de barras translucidas dos cards concluidos por dia da sprint ativa, com linha de tendencia

## 2.79.0 — 2026-11-09
- Menu de Quadros com caixa de selecao; atualizacao e sessao parametrizaveis com cronometro e renovacao por senha

## 2.78.1 — 2026-11-09
- Atualizacao automatica dos dados a cada 10 minutos; baixa de bug devolve o card a quem o abriu

## 2.78.0 — 2026-11-09
- Bug: fila de prioridade (posicao 1 = primeiro a corrigir), com encaixe, regra no banco e leitura dos bugs na ordem

## 2.77.3 — 2026-11-09
- Baixa de bug: o que foi feito vai para a Descricao e criterios de aceite, em bloco entre asteriscos, sem apagar o texto original

## 2.77.2 — 2026-11-09
- Bug: item pai obrigatorio tambem no quadro com aviso claro; recusa de regra do banco nao vira 'falha ao sincronizar'

## 2.77.1 — 2026-11-09
- Bug: rotulo da entrega diz opcional no quadro e obrigatorio no projeto

## 2.77.0 — 2026-11-09
- Cabecalho: selo Ver. x.y.z ao lado do avatar (some no celular); Regra 1 so no fluxo da skill Analise PMO Compass

## 2.76.2 — 2026-11-09
- Bugs do Kanban: rotulo Auto Corrigido! fora da conta; descricao ate 100 caracteres sem cortar

## 2.76.1 — 2026-11-09
- Bugs do Kanban: comentario vira 'o que foi feito + Analisado e Corrigido Automaticamente' e a escolha mostra o tipo

## 2.76.0 — 2026-11-09
- Regra 1: apresentar antes de criar
- Bugs do Kanban para outro sistema: pedido pronto, escolha do projeto e baixa para Em revisao

## 2.75.4 — 2026-11-09
- Celular: Minhas Entregas vira cartoes, sem tabela larga

## 2.75.3 — 2026-11-08
- Celular: Meu Trabalho, Riscos, Decisoes e Colaboradores mostram primeiro o que decide; barras sem sobreposicao

## 2.75.2 — 2026-11-08
- Celular: decisao prioritaria sobe para logo abaixo do titulo do Dashboard, com 3 linhas do texto e os botoes

## 2.75.1 — 2026-11-08
- Celular: Dashboard abre so com Prazo e cronograma (farol e decisoes); demais grupos recolhidos com o farol no cabecalho

## 2.75.0 — 2026-11-08
- Celular enxuto: cabecalho cabe inteiro (sem marca e busca) e telas so com o que apoia decisao; teste de 375 px confere o cabecalho

## 2.74.1 — 2026-11-08
- Menu: projeto ou quadro selecionado em destaque (fonte maior, negrito, cor da marca, barra e ponto)

## 2.74.0 — 2026-11-07
- Diagnostico PMO: Salvar em PDF / Imprimir em documento proprio para mostrar ao cliente; Quadro sem cobertura de documentos de projeto

## 2.73.2 — 2026-11-07
- Menu: Gestao do Projeto e Quadros / Kanban com fundo mais escuro para separar os blocos de trabalho

## 2.73.1 — 2026-11-07
- Diagnostico PMO (Dr. PMO): aponte os arquivos e receba veredito quadro ou projeto, metodologia, riscos, buracos e por que usar o Compass; nada e gravado

## 2.72.1 — 2026-11-07
- Bussola como porta unica da IA: ferramentas por permissao (projetos, documentos, Raio-X, estimar, rascunhar, What-If), botao para quem tem qualquer uma, consulta dos Arquivos passa por ela

## 2.71.1 — 2026-11-07
- Cartao do quadro: a gestao escolhe tambem prazo, bugs ligados, anexos e tarefas do cartao

## 2.71.0 — 2026-11-06
- Pessoa unica: quem sou eu cai no nome do cadastro, Entrar na Equipe com um clique e renome do colaborador leva os cards

## 2.70.2 — 2026-11-06
- Sprint do card novo: pelo Quadro Kanban vem escolhida e travada (responsavel obrigatorio); pelo Backlog o campo e livre e comeca em Sem sprint

## 2.70.0 — 2026-11-06
- Quadro com sprint simples: janela de tempo de 2 semanas, prazo em cada card, faixa com encerrar e transbordo; sem planejamento por pontos, meta nem capacidade

## 2.69.1 — 2026-11-06
- Sino separa Pendencias do dia de Avisos das automacoes; texto da tela de Automacoes explica quando o aviso chega

## 2.69.0 — 2026-11-06
- Quatro temas: Branco, Cinza, Preto e Verde (identidade Vigilae); botao da barra passa ao seguinte; axe e 375 px nos quatro

## 2.68.3 — 2026-11-06
- Resumo de entrada: coluna criada no quadro entra na soma como outras colunas

## 2.68.2 — 2026-11-06
- Resumo de entrada sem espera, so com OK registrado na auditoria de cada projeto; aviso da gestao para cards sem responsavel cadastrado; sino soma os pendentes

## 2.68.0 — 2026-11-06
- Resumo de entrada: ao logar, a pessoa ve quantos cards estao com ela; parametro da organizacao (diario por padrao, a cada login ou desligado) ja gravado

## 2.67.9 — 2026-11-06
- Cartao: Excluir, Cancelar e Salvar no cabecalho fixo; Incluir na Equipe inclui sozinho quando acha a conta com esse nome

## 2.67.8 — 2026-11-06
- Responsavel fora da equipe: gestor ve por que pode resolver e escolhe incluir na equipe (abre Pessoas e Acesso filtrado) ou passar para outro; mensagens dizem 'nome nao cadastrado'

## 2.67.5 — 2026-11-06
- Item so entra numa sprint com responsavel cadastrado: campo Sprint travado ate escolher a pessoa; backlog, planejamento, importacao e banco respeitam a regra

## 2.67.4 — 2026-11-06
- Responsavel: nome antigo do cartao e ligado ao cadastro quando so uma pessoa tem o mesmo primeiro nome

## 2.67.3 — 2026-11-06
- Responsavel sem acesso: gestor e levado a Pessoas e Acesso, demais veem gerente e administradores com e-mail; a propria pessoa pode ser responsavel; verificador de SQL aceita funcoes que devolvem tabela

## 2.67.1 — 2026-11-06
- Colaboradores: botao Adicionar Colaborador (tambem no Quadro, que nao tem Burnout Radar) e lista atualizada ao salvar

## 2.67.0 — 2026-11-06
- Banco impoe a regra do responsavel do cartao (vazio so na primeira coluna; depois, alguem da equipe do projeto)
- Responsavel do cartao: lista da equipe do projeto; vazio so na primeira coluna, obrigatorio da segunda em diante (edicao, botao, arrasto e automacao)

## 2.66.0 — 2026-11-06
- Guia do Testador (pagina para compartilhar e PDF)
- Feedback do Leandro: Bug no quadro nao fecha a janela (item pai opcional no quadro; no projeto sem itens explica e mantem o cartao); comentario e evidencias ja ao criar o item; Ctrl+V de print no cartao

## 2.65.1 — 2026-11-05
- Ajuda: menu em blocos, Quadros, nuvem por padrao e janelas de exclusao

## 2.65.0 — 2026-11-05
- Janela de confirmacao do sistema (Dlg): excluir projeto, apagar dados e apagar toda a base com botao vermelho e sem digitar nome ou APAGAR; acessivel e na varredura a11y

## 2.64.2 — 2026-11-05
- Sincronizacao: projeto apagado na nuvem nao ressuscita nem com dados locais; so sobe o criado aqui e ainda nao confirmado

## 2.64.1 — 2026-11-05
- Quadro de tarefas fora do Portfolio, Diretoria, Executiva, PMO, relatorio e priorizacao

## 2.64.0 — 2026-11-04
- Nuvem como padrao (caixa Salvar na nuvem; usar so o navegador e escolha) e sincronizacao de projetos com a nuvem como verdade: projeto vazio apagado na nuvem nao volta mais

## 2.63.2 — 2026-11-04
- Quadro de tarefas sem sprint de verdade: faixa e seletor de sprint do Kanban realmente ocultos (display !important), Backlog sem subtitulo e previsao em sprints

## 2.63.0 — 2026-11-04
- Criar projeto ou quadro avisa quando ja existe um com o mesmo nome (sem acento, hifen ou 'de' de diferenca)

## 2.62.3 — 2026-11-04
- Menu: remove Usados Recentemente; Quadros / Kanban nao fica aberto ao sair de um quadro para um projeto

## 2.62.2 — 2026-11-04
- Quadro de tarefas: campo Sprint do cartao tambem some

## 2.62.1 — 2026-11-04
- Quadro de tarefas sem sprint (todos os itens, sem seletor nem faixa de sprint, sem Planejar sprint); texto de Apagar Dados acompanha a confirmacao simples

## 2.62.0 — 2026-11-04
- Excluir projeto e apagar os dados do projeto: confirmacao simples com OK ou Cancelar, sem digitar o nome

## 2.61.3 — 2026-11-04
- Menu: Usados Recentemente; Kanban nao duplicado (Quadro Kanban, Backlog e Colaboradores so a vista); menu do quadro nao fecha ao abrir o Kanban; regex do rascunho dos modelos corrigida

## 2.60.1 — 2026-11-04
- Menu: Mais Telas vira Menos Telas quando aberto; grupo Portfolio e Relatorios (sem repetir Indicadores); dica do menu uma vez

## 2.60.0 — 2026-11-04
- Menu em tres niveis (etapa 2): Meu Dia, Visao Geral agrupada, Este Projeto com itens do dia a dia a vista e Mais Telas recolhido

## 2.59.0 — 2026-11-04
- Menu mais simples (etapa 1): um so seletor de projeto e quadro no topo (Novo Projeto, Novo Quadro, Mudar Metodologia dentro dele); etiqueta da metodologia junto do nome; linhas so entre os blocos

## 2.58.4 — 2026-11-04
- Quadro separado do projeto: com um quadro ativo a Gestao do projeto some e o menu do quadro aparece sob Quadros / Kanban; projeto nao vira quadro pela Metodologia

## 2.58.3 — 2026-11-04
- Menu: grupo Quadros / Kanban; erro de nome fala em quadro ou projeto

## 2.58.2 — 2026-11-04
- Novo Quadro: janela propria (titulo, sem passos e sem cliente, datas, orcamento e objetivo); so o nome do quadro

## 2.58.1 — 2026-11-04
- Menu em arvore: Artefatos do Projeto recuados com linha ligando ao projeto escolhido (nome em destaque); Quadro nao cai no Dashboard e abre direto no Quadro

## 2.58.0 — 2026-11-04
- Quadros: quadro de tarefas sem projeto (grupo proprio no menu, Novo Quadro so com o nome, modo Kanban, menu enxuto); migracao libera o tipo quadro

## 2.57.1 — 2026-11-04
- Menu lateral com titulos (Selecione o Projeto, Metodologias Disponiveis, Artefatos do Projeto) e linha entre os itens; janela aberta nao fecha mais ao soltar o mouse fora dela

## 2.56.3 — 2026-11-04
- Varredura de acessibilidade (axe, 3 temas) e 375 px das telas e janelas novas no CI (test:a11y); contraste do azul do tema claro e do verde do tema cinza; alertas do Dashboard e atividades da WBS abrem o proprio registro

## 2.56.1 — 2026-11-04
- Carga nao informada e sem dados: Burnout Radar, Colaboradores, Dashboard (media so de quem tem carga), contexto da IA e exportacao deixam de mostrar null% e Saudavel/OK

## 2.56.0 — 2026-11-04
- Orcamento e Custos adaptado ao projeto agil: custo por ponto entregue, previsao no termino pelo backlog e sprints, linha de orcamento sem vinculo com a WBS; Cascata e Hibrido continuam com CPI/EAC

## 2.55.0 — 2026-11-04
- Metodologia monta o menu: WBS sai do projeto agil (aparece sozinha se ja houver entregas cadastradas); primeiros passos do projeto agil falam de Backlog

## 2.54.1 — 2026-11-03
- Modelos de documentos: Criar com Rascunho da IA e Rascunho com a IA em cada documento; a IA recebe so fatos do projeto (sem dinheiro), a pessoa revê antes de adicionar; responsavel so de quem esta na equipe; nada vem como feito

## 2.53.4 — 2026-11-03
- Todas as janelas do sistema rolam por dentro quando nao cabem na tela (regra global do modal-box; 30 das 44 janelas nao tinham altura maxima)

## 2.53.3 — 2026-11-03
- Bussola: horas por pessoa so de quem lancou na janela ou esta numa equipe; media por semana conta so as semanas desde a primeira hora (projeto novo); aviso da janela de 28 dias para a IA

## 2.53.2 — 2026-11-03
- Icone da Bussola em ambar de destaque (token do tema, contraste nos tres temas)

## 2.53.1 — 2026-11-03
- IA: o provedor que roda e o que a tela mostra passam a ser o mesmo (so a chave do Gemini salva ja ativa o Gemini); consulta as chaves do servidor antes de escolher; nao ativa provedor sem chave

## 2.53.0 — 2026-11-03
- Bussola de Negocios: botao na barra superior para os perfis escolhidos (permissao ask_compass); pergunta sobre todos os projetos (maior desvio com sugestoes para retomar, horas por pessoa, atrasos, riscos, decisoes, sobrecarga, orcamento); numeros vindos do banco com perfil respeitado; perguntas livres pela IA do usuario

## 2.52.0 — 2026-11-03
- Maiusculas nos rotulos de botoes, menus e titulos; botoes e links para telas fechadas ao perfil somem; Meus Indicadores com o total entre projetos (funcao my_workload no banco)

## 2.50.0 — 2026-11-03
- Meus Indicadores (em Indicadores): atrasadas, vencem nos proximos N dias, parado, velocidade de entrega, tempo ate concluir, horas, impedimentos e orientacao do dia; filtros; meus projetos

## 2.49.2 — 2026-11-03
- Boas praticas: CI com lint, segredos, npm audit de producao, trava de versao e varredura de projeto vazio; ESLint nos erros graves (2 achados corrigidos); EditorConfig; CHANGELOG gerado do Git; npm run check:all

## 2.49.1 — 2026-11-03
- Quadro: o botao de impedimentos abre a lista dos impedimentos abertos (resolver, ir aos ritos ou registrar na Sprint atual) em vez de levar a outra tela

## 2.49.0 — 2026-11-03
- Lista de tarefas no cartao e regras de passagem do quadro por projeto (sair de uma coluna exige tarefas concluidas; gestao move com motivo); tarefas padrao dos cartoes novos; regra imposta pelo servidor

## 2.48.2 — 2026-11-03
- Quadro refeito depois que as configuracoes do projeto chegam: colunas criadas pela gestao (ex.: Em testes de QA) nao somem para quem entra

## 2.48.1 — 2026-11-03
- Boas-vindas so na primeira vez de cada conta (marca no servidor; qualquer fechamento conta como visto); teste da autonomia corrigido

## 2.48.0 — 2026-11-03
- Gestao move o cartao de outra pessoa em caso excepcional informando o motivo (historico); parametrizavel

## 2.47.2 — 2026-11-03
- Barra superior mostra o nome da pessoa (e-mail na dica)

## 2.47.1 — 2026-11-03
- Cartao: janela com rolagem e altura maxima; comentario e evidencias lado a lado

## 2.47.0 — 2026-11-03
- Autonomia do time no quadro: a gestao define quem move os cartoes, colunas so da gestao e colunas que exigem comentario; o time comenta e anexa evidencias no cartao; regra imposta pelo servidor; sem permissao nao ha link, clique nem arrasto; aviso de tela fora do perfil so quando a pessoa escolhe a tela

## 2.46.1 — 2026-11-03
- Banco: endurecimento (search_path fixo nas funcoes definer; anonimo sem execucao nem privilegios) com verificador; correcao da aprovacao de horas que nao gravava no servidor (inserir-ou-atualizar); indicadores de horas atualizam na hora

## 2.46.0 — 2026-11-03
- Horas: orcamento do projeto (faixas de aviso e critica parametrizaveis, bloqueio opcional ao chegar em 100%), alerta de urgencia maxima ao gerente pelo servidor, medidor em Horas e grupo Horas do projeto nos indicadores

## 2.45.0 — 2026-11-03
- Avisos: botao abre o proprio registro (lancamento, item) ou nao existe; mensagens com concordancia certa (Msg: n, agree, sentence, fix); historico de cada lancamento de horas escrito pelo servidor e Trilha do projeto

## 2.44.2 — 2026-11-03
- Sair / trocar de usuario: fora dos menus, no fim da barra lateral, em destaque vermelho

## 2.44.1 — 2026-11-03
- Ler os bugs com uma IA: explicito em Configuracoes (comando e instrucao prontos para copiar) e na Ajuda

## 2.44.0 — 2026-11-03
- Horas: cada pessoa lanca as proprias; o gerente so por outra pessoa em caso extremo, com justificativa registrada (tela e servidor)

## 2.43.2 — 2026-11-03
- Equipe: ao ligar a conta ao projeto (troca de perfil ou acesso), a lista de colaboradores e o Burnout Radar se atualizam na hora

## 2.43.1 — 2026-11-03
- Lista de projetos da pessoa: rodape sem quebra de texto

## 2.43.0 — 2026-11-03
- Horas: entrega obrigatoria, hora extra com motivo e liberacao do gerente, aprovacao (aprovar/reprovar/pedir ajuste), regras parametrizaveis (prazo em dias uteis, ate o N-esimo dia util do mes seguinte, entrega encerrada) e fechamento de periodo; travas no servidor; botao de limpar nos campos com sugestoes

## 2.42.3 — 2026-11-02
- Excecao de calendario: auditoria com a justificativa inteira e o dia da semana; lista mostra o dia da semana

## 2.42.2 — 2026-11-02
- Item: a Situacao lista as colunas do quadro (inclui as criadas) e nunca grava vazio

## 2.41.1 — 2026-11-02
- Raias: Tipo, Responsavel e Estimativa lado a lado, rotulo em cima

## 2.42.0 — 2026-11-02
- Historico por card (de -> para, com pesquisa) e linha de base nao cobrada de projeto Agil

## 2.41.0 — 2026-11-02
- Automacoes do quadro (gatilho: coluna, criacao, responsavel, fim da sprint; acoes: atribuir, alterar dado, mover, avisar) e avisos na tela apos o login; raias com listas de selecao em vez de caixas

## 2.40.0 — 2026-11-02
- Quadro: raias filtradas (tipo, responsavel, estimativa) abaixo da raia geral, recolhiveis; colunas arrastaveis; Sprint atual com numeros em linha; sem historico do navegador no campo Responsavel; base dos avisos na tela

## 2.39.0 — 2026-11-01
- schema.sql: coluna extensions da sprint
- Fim da sprint: ponto de validacao (estender 1 semana, passar o que sobrou para a proxima sprint ou devolver ao backlog), aviso nas telas da sprint, extensao registrada

## 2.38.3 — 2026-11-01
- UX: cartoes de numeros em duas colunas no celular (Riscos, Horas, Backlog, Portfolio, Painel)

## 2.38.2 — 2026-11-01
- Projetos da pessoa: marcar varios e salvar de uma vez (rascunho, Salvar/Cancelar, fecha e atualiza a linha)

## 2.38.1 — 2026-11-01
- Login: Enter nos campos de e-mail, senha e SSO entra

## 2.38.0 — 2026-11-01
- UX: Kanban legivel no celular (rolagem lateral so do quadro, colunas com largura minima); barra do topo sem corte (Ver como so no computador)

## 2.37.0 — 2026-11-01
- Calendario: seletor de 12 anos com setas para qualquer ano; vale para qualquer ano

## 2.36.0 — 2026-11-01
- Calendario enxuto (resumo do ano, meses em abas, feriado que repete todo ano); secoes recolhiveis com tom por funcao nas Configuracoes; regra na skill

## 2.35.0 — 2026-11-01
- Calendario de trabalho: fim de semana e feriados nao recebem datas do plano; excecao so do gerente, com justificativa; feriados nacionais calculados e feriados do projeto; capacidade da sprint em dias uteis

## 2.34.0 — 2026-11-01
- Sprint atual para o time (Sprints e Ritos so para quem conduz); base vazia sem projeto de enchimento: depois de zerar, quem entra cria o primeiro projeto

## 2.33.0 — 2026-11-01
- Ver como outro perfil (Administrador, so visualizacao); incluir pessoa no projeto cria e liga o colaborador; Minha conta acompanha o login; Meu projeto vazio vira espaco local que nao sobe para a nuvem

## 2.31.0 — 2026-11-01
- Cada perfil ve so o que precisa: visoes de portfolio, gestao e carga do time (menu, abertura direta e banco); Meu trabalho com entregas, prazo e chance de estourar, time e o que o projeto deve entregar; Minha conta; uma unica entrada de conta no topo

## 2.30.0 — 2026-11-01
- Raiz dos dados de demonstracao em projeto real: memoria pertence ao projeto ativo, demo nunca sobe para a nuvem; varredura de projeto vazio; mapa de dados e documento; reset inclui mensagens

## 2.29.0 — 2026-11-01
- Sem login: tela de entrada cobre o app (nada do projeto anterior aparece), avatar e Comece aqui deixam de aparecer

## 2.28.0 — 2026-11-01
- Sair limpa o navegador (dados, sessao e cache) e outra pessoa que entra nao ve os dados da anterior; sem login nao mostra Administrador; indicadores sem dado nao mostram verde

## 2.27.0 — 2026-11-01
- Barra de rolagem larga (16 px) e colorida, com trilha e destaque ao passar o mouse

## 2.26.0 — 2026-11-01
- Relatar um bug cria o item Bug filho de uma entrega, com orientacao de preenchimento e anexos no proprio item; remove o canal separado de problemas reportados

## 2.25.0 — 2026-11-01
- Itens entram pelo Backlog e pela sprint (Scrum) com opcao de Kanban continuo; item urgente na sprint com motivo; Sair/trocar de usuario no menu

## 2.24.0 — 2026-11-01
- Relato de problemas com anexos; bug como filho de uma entrega; Kanban com colunas sempre visiveis e importacao; sprints com historia e troca sem engessar; planilhas modelo e planilha do ciclo; saude sem dados nao e mais 100

## 2.23.0 — 2026-11-01
- Cadastro com conhecimentos e ferramentas em nivel (junior/pleno/senior) e catalogo comum; avaliacao da pessoa e do gerente por projeto; perfis dispensados do cadastro complementar

## 2.22.0 — 2026-11-01
- Ver cadastro de cada pessoa: administrador ve tudo, gerente responsavel ve as pessoas dos seus projetos sem o telefone

## 2.21.0 — 2026-11-01
- Usuarios: inativar, reativar e excluir (varios de uma vez), trocar responsavel das atividades pendentes (admin e gerente responsavel), chave de IA salva visivel no campo, botao Novo usuario

## 2.20.1 — 2026-11-01
- Testar conexao da IA: botao por provedor faz uma pergunta minima e explica chave recusada, saldo ou rede

## 2.20.0 — 2026-11-01
- Cadastro fechado: so o administrador cria contas (nome + e-mail), senha temporaria por e-mail, troca obrigatoria no primeiro acesso, cadastro complementar com consentimento LGPD do WhatsApp

## 2.19.3 — 2026-10-31
- Comece aqui: passo da IA so fica feito quando existe chave de verdade (consulta o servidor quando conectado a nuvem)

## 2.19.2 — 2026-10-31
- Apagar tudo de verdade: reset da base leva projetos, equipe e configuracoes da nuvem; limpar projeto de exemplo nao recria os dados; telas sem texto de exemplo fixo

## 2.19.1 — 2026-10-31
- Apagar dados num so lugar: dados do projeto, projeto inteiro ou toda a base, com resumo do que sera apagado e confirmacao digitada

## 2.19.0 — 2026-10-31
- Gerente responsavel por projeto: so ele (e o administrador) inclui pessoas; lista de projetos com caixas de selecao e Todos os projetos

## 2.18.6 — 2026-10-31
- Pessoas e acesso: perfil e projetos de cada pessoa na mesma lista, com busca e filtro por projeto; remove o cartao Membros deste projeto que nao acompanhava o projeto ativo

## 2.18.5 — 2026-10-31
- Menu: titulo Gestao do projeto centralizado, seta sem sobrepor o texto

## 2.18.4 — 2026-10-31
- Menu: area Gestao do projeto recolhe tudo de uma vez, lembra a escolha e abre sozinha ao navegar para uma tela dela

## 2.18.3 — 2026-10-31
- Configuracoes reorganizadas por afinidade: Projeto e organizacao, Pessoas e acesso, IA, Comunicacao, Nuvem e dados

## 2.18.2 — 2026-10-31
- Vincular conta ja ao criar colaborador; botao fechar do modal de colaborador com nome acessivel; telas novas conferidas em 3 temas e 375/1280 px

## 2.18.1 — 2026-10-31
- Time atualiza status e datas reais das proprias tarefas do cronograma; corrige erro ao abrir a tabela do WBS para quem so consulta

## 2.18.0 — 2026-10-31
- Perfis de acesso por permissao (PMI, Agil e personalizados), Meu trabalho, vinculo conta-colaborador, Excluir projeto e Limpar dados completo

## 2.17.0 — 2026-10-31
- UX: Dashboard passa para a area do projeto; nota Ritmo da sprint no agil; metodologia facil de achar; projeto agil novo abre no Backlog; Atualizado ha contado pela data de referencia

## 2.16.0 — 2026-10-31
- Etapa "Ritos da sprint" (planejamento, reuniao diaria com impedimentos, revisao, retrospectiva com acoes, refinamento); Modelos (5W2H, SWOT, comunicacao, cutover, handover); Kanban com colunas, limites e campos do cartao personalizaveis

## 2.15.3 — 2026-10-31
- Acessibilidade e toque: cartao do Kanban sem botao dentro de botao, titulos de tela como titulos reais, alvos de toque maiores, contraste do ? e dos contadores

## 2.15.2 — 2026-10-31
- Menu: area de gestao do projeto com fundo levemente diferenciado

## 2.15.1 — 2026-10-31
- Menu: divisor "Gestao do projeto" separa os paineis e indicadores da area do gerente de projeto e da equipe

## 2.15.0 — 2026-10-31
- Capacidade por pessoa (ritmo real, folgas e alocacao) no planejamento da sprint; IA estima pontos e sugere dividir itens grandes calibrada pelo historico do time

## 2.14.0 — 2026-10-31
- Backlog: importar itens por planilha (Jira/Excel) e planejar sprint com sugestao do sistema (pontos x capacidade, reserva e comparacao com a velocidade do time)

## 2.13.0 — 2026-10-31
- Relatorio executivo mostra a metodologia de cada projeto (coluna e rotulo dos graficos); corrige teste do relatorio
- Comparativo por metodologia (situacao e evolucao) no Painel da Diretoria; metodologia visivel em todas as listas de projeto e nas exportacoes

## 2.12.1 — 2026-10-31
- Icone da metodologia antes do nome do projeto (menu, busca, lista do topo) com legenda; metodologia gravada no cadastro do projeto

## 2.12.0 — 2026-10-31
- Perfil de PMO passa a ser da organizacao (vale para todos os projetos; so administrador altera); nova tabela org_settings

## 2.11.0 — 2026-10-31
- Modulo agil (Quadro Kanban com limite WIP, Backlog, Sprints com burndown e velocidade), Dashboard por metodologia, codigos SC-nnn sequenciais, projeto troca limpa cache da RACI

## 2.10.0 — 2026-10-31
- Metodologia do projeto (Agil, Cascata, Hibrido) molda o menu; novos dados de demonstracao, um por metodologia; recarregar demonstracao

## 2.9.3 — 2026-10-30
- Botoes que fingiam funcionar: Perguntar a IA (Repositorio), Redigir mensagem (stakeholder), Copiar acoes da ata agora sao reais; Congelar e Agendar lembrete marcados Em breve

## 2.9.2 — 2026-10-30
- Scope Changes: Analise IA e Relatorio scope creep funcionam de verdade (antes eram so uma mensagem)

## 2.9.1 — 2026-10-30
- Sugestão de subtarefas da IA (e subtarefa manual) abre a entrega e aparece na hora, inclusive no Gantt

## 2.9.0 — 2026-10-30
- Ajustes de UX/UI: menu em gaveta no celular, painéis do menu em um só visual, nome do projeto sem repetição, textos a partir de 11 px, farol da Diretoria em palavras, RACI compacta no celular, boas-vindas em passos e nomes acessíveis em Configurações

## 2.8.1 — 2026-10-30
- Indicador de progresso para processos longos (etapas reais, tempo, cancelar, erro claro) e atalho para as sugestões do Painel da Diretoria

## 2.8.0 — 2026-10-26
- Matriz RACI por entrega e exportação em Excel (WBS, Riscos, Horas, Indicadores, RACI)

## 2.7.1 — 2026-10-24
- Relatório Executivo (decisões em destaque, gráficos, seletor de projeto, PDF) e menu com Projeto > Ações do projeto e Sistema separado

## 2.6.2 — 2026-10-24
- Menu: Painéis sempre abertos; Indicadores, Ações e Sistema recolhidos e abertos só com item selecionado

## 2.6.1 — 2026-10-24
- Menu em 3 blocos (Indicadores Gerenciais, Ações do Gerente de Projeto, Sistema) e teste do assistente com orientação quando não há destinatário

## 2.5.2 — 2026-10-24
- Visão do PMO abaixo da Visão Executiva; guia dos tipos de PMO em popup junto ao seletor

## 2.5.1 — 2026-10-24
- Visão do PMO: guia 'o que cada visão oferece' dentro do sistema

## 2.5.0 — 2026-10-24
- Visão do PMO: indicadores por tipo de PMO

## 2.4.0 — 2026-10-23
- Indicadores do Portfólio e área/departamento do projeto

## 2.3.0 — 2026-10-23
- Linha de base: salvar o plano aprovado e comparar com o plano atual

## 2.2.0 — 2026-10-23
- Mensagem de status pronta para copiar/colar no WhatsApp e e-mail

## 2.1.8 — 2026-10-23
- Acessibilidade dos divisores e do botão de recolher o menu

## 2.1.7 — 2026-10-23
- Ícones (?) com 'o que é e como usar' nas telas novas; Gantt legível com coluna de nomes larga

## 2.1.5 — 2026-10-23
- Terminologia de RH: pessoas são 'colaboradores' (Recursos/membro só para ferramentas e acesso)

## 2.1.4 — 2026-10-23
- Aviso de versão imediato quando o service worker ativa

## 2.1.3 — 2026-10-23
- Menu recolhível em ícones e divisores arrastáveis em Riscos e Horas

## 2.1.2 — 2026-10-23
- Menu lateral com largura ajustável

## 2.1.1 — 2026-10-23
- Aviso de nova versão na tela com botão Atualizar agora
