# Regras do TCG

Documento em elaboração. Somente regras confirmadas são normativas.

## 1. Tipos de cartas

Todas as cartas possuem nome (name) e tipo (type).

Tipos: ACTOR, INSTANT, SCENE e EQUIPMENT.

Somente Actors possuem cor. Cores disponíveis: RED, GREEN, BLUE, YELLOW, PURPLE e COLORLESS.

Actors podem possuir até três cores distintas, embora múltiplas cores sejam incomuns. COLORLESS pode coexistir com outras cores.

### 1.1. Actor

Propriedades: cores, vigor, attacks, abilities, level, evolvesFrom, fusesFrom e archetype.

- Níveis: BASE, EVOLVED, ULTIMATE e LEGEND.
- Arquétipos inicialmente definidos: DRAGON, HUMAN e UNDEAD.
- Cada Actor possui exatamente um arquétipo.
- Um Actor pode possuir simultaneamente evolvesFrom e fusesFrom. O jogador escolhe entre evolução e fusão, desde que cumpra os respectivos requisitos.
- LEGEND é um nível de Actor, não um tipo independente.
- Cada jogador começa a partida com sua Legend na Legend Zone.
- Quando uma Legend é destruída, seu proprietário perde a partida.

### 1.2. Instant

Carta de efeito utilizada diretamente da mão, exclusivamente durante o próprio turno. Após sua resolução, é enviada à Discard Zone.

### 1.3. Scene

- Carta de efeito que permanece ativa no campo.
- Apenas uma Scene pode permanecer ativa por partida.
- Seus efeitos se aplicam a ambos os jogadores.
- Quando uma nova Scene é jogada, a anterior é destruída.

### 1.4. Equipment

- Pode ser equipado a um Actor em campo.
- Cada Actor pode possuir no máximo um Equipment.
- Não é permitido equipar um Actor que já possui um Equipment.
- Quando um Actor é destruído, seu Equipment também é destruído.

## 2. Campo e zonas

### 2.1. Deck

Cada jogador possui um deck de 40 cartas, sem contar sua Legend inicial.

### 2.2. Discard Zone

Recebe cartas destruídas, descartadas ou enviadas à zona por efeitos.

### 2.3. Hand

- Cada jogador compra seis cartas no início da partida.
- Cada jogador compra uma carta no início do próprio turno.
- Se o jogador possuir dez ou mais cartas na mão, não pode iniciar compras, buscas no deck ou recuperação de cartas da Discard Zone para a mão.
- Esse limite é uma condição para iniciar a ação ou efeito, não um limite rígido de tamanho da mão. Uma compra múltipla iniciada com menos de dez cartas é executada integralmente: com nove cartas, comprar três resulta em doze cartas na mão.
- Retornos obrigatórios de cartas à mão não são bloqueados por esse limite, inclusive involução e retorno de um Actor do campo.

### 2.4. Ink Zone

- As Inks escolhidas na definição do deck são organizadas em uma fila cíclica.
- Apenas uma Ink pode estar ativa por vez.
- Quando utilizada, a Ink atual retorna ao final da fila.
- No início do próprio turno, caso não exista uma Ink ativa, a próxima da fila é ativada.

### 2.5. Battle Zone

Cada jogador possui três posições de batalha: LEFT, CENTER e RIGHT.

- Actors são jogados nessas posições. Um Actor comum só pode mudar de posição por efeito, não por ação manual.
- A Legend pode subir da Legend Zone para qualquer posição desocupada da Battle Zone ou retornar à Legend Zone.
- A Legend pode realizar apenas uma dessas movimentações por turno: no turno em que sobe, não pode descer; no turno em que desce, não pode subir.

### 2.6. Legend Zone

- Cada jogador começa a partida com sua Legend nessa zona.
- Enquanto o jogador possuir Actors na Battle Zone, sua Legend na Legend Zone não pode ser alvo de declarações de ataque adversárias por regra geral. Efeitos e ataques que explicitamente miram a Legend Zone ou atacam diretamente podem contornar essa proteção. A proteção não impede efeitos de dano em geral.
- Quando estiver na Battle Zone, pode ser alvo de ataques como qualquer outro Actor.
- A destruição da Legend resulta na derrota de seu proprietário.

### 2.7. Scene Zone

Zona compartilhada entre ambos os jogadores, com capacidade para uma única Scene ativa.

## 3. Composição do deck

- Exatamente 40 cartas.
- Uma Legend adicional, definida separadamente das 40 cartas, que começa na Legend Zone e não precisa ser comprada.
- No mínimo uma e no máximo três cores de Ink distintas.
- As cores válidas de Ink são RED, GREEN, BLUE, YELLOW e PURPLE. COLORLESS não é uma cor de Ink válida.
- As Inks são atributos da definição do deck, não cartas; não contam nas 40 cartas e não precisam ser compradas.
- As cores de Ink escolhidas não restringem as cores das cartas permitidas no deck. Por exemplo, um deck com apenas Ink BLUE pode incluir cartas RED.
- São permitidas até três cartas com o mesmo nome no deck, independentemente de seus identificadores, versões ou efeitos. Por exemplo, três cartas chamadas Dragon com efeitos diferentes atingem o limite de três.
- A definição do deck deve possuir exatamente uma Legend inicial.

## 4. Preparação da partida

- O primeiro jogador é escolhido aleatoriamente (RNG), representado visualmente por uma moeda no frontend.
- A ordem inicial da fila de Inks é definida pelo jogador durante a construção do deck, sem sorteio.
- Os decks são embaralhados aleatoriamente antes da compra inicial.
- Cada jogador começa com seis cartas na mão, sem obrigatoriedade de possuir um Actor.
- Não existe Mulligan.
- As Battle Zones começam vazias; a Legend inicial de cada jogador começa na Legend Zone.
- Por ação normal, apenas Actors sem requisitos de evolução ou fusão (evolvesFrom e fusesFrom) podem ser jogados diretamente; são os Actors BASE. Efeitos podem permitir invocações diretas de outros Actors sem cumprir esses requisitos, conforme a seção 8.3.
- O jogador que começa a partida não pode atacar nem gerar Ink no seu primeiro turno.

## 5. Fluxo do turno

As fases seguem a ordem DRAW → MAIN → BATTLE → END.

- DRAW: compra de uma carta no início do próprio turno, seguida da geração de Ink, quando permitida.
- MAIN: fase principal; jogar cartas, evoluir, fundir, movimentar a Legend e atribuir Ink são ações exclusivas desta fase.
- BATTLE: fase de combate.
- END: encerramento do turno.

Não há limite numérico por turno para jogar Actors, Instants, Scenes ou Equipments, nem para realizar evoluções ou fusões. Todas as ações devem respeitar seus requisitos e as demais regras do jogo, incluindo capacidade das zonas e restrições de Equipment.

Cada Actor elegível pode atacar uma vez por turno, escolhendo apenas um de seus ataques. Atacar não encerra automaticamente o turno: o jogador pode atacar com todos os Actors elegíveis antes de encerrá-lo.

O jogador pode encerrar voluntariamente o turno sem precisar realizar todas as ações possíveis, desde que não haja uma decisão pendente. Enquanto um prompt de decisão estiver ativo (seleção de carta, zona ou outra escolha), o jogador solicitado deve resolvê-lo antes de realizar qualquer outra ação, inclusive encerrar o turno. Mantém-se a restrição de ataque e geração de Ink do primeiro jogador em seu primeiro turno.

- Ao entrar na BATTLE, não é permitido retornar à MAIN; após a fase de batalha, o turno deve ser encerrado.
- Um Actor pode atacar no mesmo turno em que foi jogado, desde que satisfaça os requisitos de energia do ataque e as demais regras aplicáveis.

## 6. Sistema de Ink

- A Ink disponível na Ink Zone pode ser atribuída a um Actor, acrescentando um contador de energia da cor correspondente.
- Não existe limite máximo de contadores de energia por Actor; eles podem ser de uma ou mais cores.
- A atribuição da Ink ativa faz sua cor retornar ao final da fila, conforme a seção 2.4.
- Uma Ink não utilizada permanece disponível no próximo turno; nesse caso, não é gerada outra Ink.
- Os custos dos ataques representam requisitos de energia: o Actor deve possuir contadores suficientes das cores exigidas.
- Um requisito COLORLESS pode ser satisfeito por contadores de qualquer uma das cinco cores, sem reutilizar um mesmo contador para satisfazer duas unidades do requisito.
- Atacar normalmente não remove contadores de energia. Ataques podem remover contadores por meio de seus efeitos específicos.
- Instants, Scenes, Equipments e habilidades não possuem custo de Ink como propriedade de sua definição. Habilidades podem exigir energia de determinada cor por meio de seus efeitos, não como custo estrutural da habilidade.

- A atribuição de Ink ocorre exclusivamente durante a MAIN.
- A Legend pode receber contadores de energia enquanto estiver na Legend Zone.
### 6.1. Descarte e recuperação de Ink

- Contadores de energia removidos por efeitos, pela destruição de um Actor ou pelo retorno de um Actor à mão são enviados ao descarte de Ink.
- Energias descartadas podem ser recuperadas por efeitos e atribuídas diretamente a Actors, inclusive de cores não presentes na definição de Ink do deck.
- Não é permitido recuperar energia descartada para a Ink Zone ou para a fila de geração.
- A fusão transfere todos os contadores dos materiais ao Actor resultante, sem descartá-los. Evolução e involução preservam os contadores.
- Proposta técnica: manter o descarte de Ink separado do descarte de cartas no estado interno, com apresentação unificada no frontend.

## 7. Combate e vigor

- Um Actor pode escolher como alvo qualquer Actor adversário nas três posições da Battle Zone, sem restrição de posição correspondente.
- A Legend na Legend Zone só pode ser alvo de ataques comuns quando seu controlador não possuir Actors na Battle Zone, ressalvadas as exceções da seção 2.6.
- A Legend só pode atacar quando estiver na Battle Zone.
- A Legend pode utilizar habilidades tanto na Legend Zone quanto na Battle Zone, respeitando eventuais requisitos de zona definidos pela habilidade.
- Quando o vigor de um Actor chega a zero, ele é destruído imediatamente, exceto quando um efeito aplicável permite que sobreviva.
- Não existe mecânica de fraqueza ou resistência baseada na cor da carta.

### 7.1. Tipos de alvo dos ataques

- INDIVIDUAL: seleciona um inimigo válido.
- ALL: atinge todos os inimigos na Battle Zone.
- SELECTABLE_FREE: seleciona X alvos válidos, podendo repetir o mesmo alvo.
- SELECTABLE_INDIVIDUAL: seleciona X inimigos distintos na Battle Zone, até três.

A quantidade X é definida pelo ataque.

- SELECTABLE_INDIVIDUAL pode ser realizado mesmo quando existem menos alvos válidos distintos do que X; nesse caso, pode atingir os alvos disponíveis.
- Ataques em área aplicam dano simultaneamente aos alvos.
- SELECTABLE_FREE resolve os golpes sequencialmente, gerando eventos independentes de dano para cada ocorrência de seleção, inclusive quando o mesmo Actor é selecionado três vezes.

### 7.2. Condições especiais

| Condição | Efeito | Remoção |
| --- | --- | --- |
| POISONED | Sofre 1 de dano no fim de cada turno. | Não desaparece automaticamente. |
| PARALYZED | Não pode atacar. | Desaparece no fim do turno do controlador do Actor. |
| BURNED | Sofre 2 de dano no fim de cada turno. | Desaparece na resolução de um ataque, inclusive se seu dano for bloqueado. Não desaparece se o ataque for cancelado. |
| SLEEPING | Não pode atacar. | Desaparece ao receber dano de qualquer fonte ou receber energia anexada. Um ataque que não causa dano não remove essa condição por si só. |

- Um Actor pode ter múltiplas condições especiais diferentes simultaneamente.
- Nenhuma condição especial se acumula consigo mesma; reaplicá-la não multiplica seu efeito.
- Os danos de condições diferentes são separados, com um evento de dano por ocorrência. Por exemplo, POISONED e BURNED geram um evento de 1 de dano e outro de 2 de dano.

O dano de POISONED e BURNED ocorre ao final de cada turno, seja do controlador ou do adversário. POISONED resolve antes de BURNED.

## 8. Evolução e fusão

### 8.1. Evolução

- evolvesFrom pode exigir uma carta específica ou um conjunto de características do Actor, como cor, nível e arquétipo.
- Um Actor pode evoluir no mesmo turno em que foi jogado e realizar evoluções sucessivas no mesmo turno (por exemplo, BASE → EVOLVED → ULTIMATE), desde que satisfaça os requisitos.
- Na evolução por características, o vigor base da carta resultante deve ser igual ou superior ao vigor base do Actor utilizado.
- A carta evoluída mantém o dano acumulado, os contadores de energia e o Equipment do Actor anterior.
- A evolução remove as condições especiais do Actor anterior.
- As cartas anteriores permanecem na pilha sob o Actor resultante, sem ir para a Discard Zone.

### 8.2. Fusão

- Uma fusão utiliza dois ou três Actors em campo, conforme seus requisitos fusesFrom.
- Cada requisito pode especificar uma carta por nome ou por características, e a mesma fusão pode combinar ambos os tipos. Exemplo: Guerreiro da Espada Flamejante exige Guerreiro da Espada e uma carta de cor RED.
- Actors jogados no mesmo turno podem ser utilizados na fusão.
- O jogador escolhe uma posição disponível da Battle Zone para o resultado da fusão, inclusive uma posição liberada por um dos materiais.
- Todos os materiais de fusão são enviados à Discard Zone, incluindo as cartas abaixo deles em suas pilhas de evolução. A fusão não preserva a pilha dos materiais. Utilizar um material conta como descarte, não como destruição.
- O Actor resultante utiliza as características de sua própria definição de carta.
- Todos os contadores de energia dos materiais são combinados, sem limite máximo.
- O vigor restante do Actor resultante é determinado pela soma do vigor restante dos materiais. Exemplo: materiais com 4 e 3 de vigor restante geram um Actor com 7 de vigor restante (para uma carta com vigor máximo de 10). O vigor restante resultante é limitado ao vigor máximo da nova carta. Exemplo: se a soma for 12 e o vigor máximo for 10, o resultado entra com 10 de vigor.
- Os Equipments dos materiais são enviados à Discard Zone.
- Não existe de-fusão na versão inicial.
- As condições especiais dos materiais são removidas.

### 8.3. Regras comuns

- Quando um Actor com uma pilha de evolução é destruído, todas as cartas da pilha vão para a Discard Zone. Uma fusão não possui pilha de materiais, pois estes já foram descartados.
- Os requisitos de evolução e fusão consideram somente a carta superior de cada pilha.
- Um Actor invocado por fusão pode evoluir normalmente ou ser utilizado como material de outra fusão, desde que satisfaça os requisitos.
- Efeitos podem invocar diretamente Actors EVOLVED ou ULTIMATE, ignorando os requisitos tradicionais de evolução ou fusão quando o efeito assim permitir. A pilha de evolução é consequência do método de evolução, não um requisito para permanecer em campo.
- Jogar, evoluir e fundir um Actor geram um acontecimento comum de entrada em campo, com informação sobre o modo de entrada (played, evolved ou fusioned). Habilidades podem reagir à entrada em geral ou filtrar por esse modo.
- Na versão inicial, Legends não podem ser utilizadas como material de evolução ou fusão.
- Evoluções específicas de Legend com cartas presentes no deck são uma possibilidade futura, não uma regra vigente. Não está prevista fusão de Legends.

### 8.4. Involução por efeito

- A involução retorna a carta de evolução superior à mão e faz a carta imediatamente abaixo assumir a posição. Exemplo: em uma pilha BASE → EVOLVED → ULTIMATE, involuir a ULTIMATE retorna essa carta à mão e restaura a EVOLVED.
- A involução preserva os contadores de energia, o Equipment e as condições especiais, além do dano acumulado. O Equipment permanece equipado mesmo que o Actor restaurado não cumpra seus requisitos originais de equipagem.
- A mudança de vigor máximo gera um evento de alteração de vigor (Health Change Event); se o dano acumulado for igual ou superior ao novo vigor máximo, o Actor é destruído, salvo efeito de sobrevivência aplicável.
- A involução utiliza a pilha de evolução existente; não restaura materiais de fusão descartados.

### 8.5. Retorno à mão por efeito

- Quando um Actor evoluído retorna à mão sem ser por involução, todas as cartas da sua pilha de evolução retornam à mão. Seus contadores de energia são enviados ao descarte de Ink. Retornos obrigatórios não são impedidos pelo tamanho da mão.

## 9. Habilidades

### 9.1. Categorias

- IGNITION: habilidade ativada manualmente pelo jogador quando suas restrições permitem.
- TRIGGER: habilidade ativada automaticamente quando seu acontecimento e demais requisitos são satisfeitos, sem exigir confirmação para ativá-la.
- MODIFIER: habilidade contínua que modifica atributos ou regras enquanto suas condições são satisfeitas.

### 9.2. Restrições de ativação

Cada habilidade pode definir as próprias restrições:

- Where: zona em que a carta deve estar para utilizar a habilidade.
- When: fase ou momento em que a habilidade pode ser utilizada.
- Times: limite de ativações específico da habilidade.

Exemplos de combinações (nomenclatura ilustrativa):

| Where | When | Times |
| --- | --- | --- |
| HAND | MAIN | Conforme a habilidade |
| LEGEND_ZONE | MAIN | Conforme a habilidade |
| BATTLE_ZONE | BATTLE | Conforme a habilidade |
| BATTLE_ZONE_LEFT | MAIN | Conforme a habilidade |
| DISCARD_ZONE | MAIN | Conforme a habilidade |
| FIELD | ANYTIME | ONCE_PER_TURN |

- Habilidades podem ser ativadas a partir da mão ou da Discard Zone quando suas restrições Where/When permitirem.
- O limite de ativações é definido individualmente por habilidade, por exemplo uma vez por turno.
- Uma habilidade que exige seleção de alvo não pode ser ativada se não existir nenhum alvo válido.
- FIELD engloba a Legend Zone e a Battle Zone.
- ANYTIME permite ativação manual apenas no próprio turno, respeitando as restrições da habilidade.
- O jogador não pode iniciar ações por comando durante o turno adversário; pode apenas responder a uma solicitação de decisão originada por um efeito reativo. Exemplo: quando um Actor é atacado, seu controlador pode ser solicitado a escolher outro Actor aliado como alvo, conforme o efeito.
- ONCE_PER_TURN é contabilizado por instância de carta e habilidade, não por nome. Dois Actors Ninja com a habilidade Atirar Kunai podem utilizá-la uma vez cada no mesmo turno. Se uma carta sair do campo e retornar no mesmo turno, o limite de ativações é reiniciado, permitindo utilizar a habilidade novamente.

### 9.3. Prevenção de ações e efeitos

- Não existe cancelamento de ataque mediante interrupção ou resposta durante sua resolução.
- Efeitos podem impedir preventivamente a ativação de habilidades. Exemplo: enquanto determinado Actor estiver na Battle Zone, as habilidades dos Actors BASE não podem ser ativadas.
- Efeitos podem impedir a declaração de ataques. Exemplo: o adversário não pode declarar ataques enquanto determinada condição estiver satisfeita.
- Efeitos podem impedir dano de ataques sem impedir necessariamente sua declaração. Exemplo: o Actor não recebe dano de ataques de Actors BASE.
- Bloquear a declaração ou a ativação é diferente de cancelar algo já declarado; impedir dano é diferente de impedir um ataque.
- A supressão pode abranger todos os efeitos ou apenas efeitos de uma categoria específica, incluindo MODIFIER.

### 9.4. Ordem de resolução de Triggers

Quando múltiplos Triggers são ativados simultaneamente, primeiro são resolvidos os do jogador ativo (dono do turno), depois os do adversário, e por último os da Scene compartilhada, independentemente de quem a jogou.

Para cada jogador, a ordem de prioridade das origens é:

1. Legend Zone
2. Battle Zone LEFT
3. Battle Zone CENTER
4. Battle Zone RIGHT
5. Hand
6. Discard Zone

A prioridade é determinada pela zona atual, não pelo nível do Actor. Uma Legend na Battle Zone RIGHT utiliza a prioridade dessa posição.

Entre Triggers simultâneos de cartas na mão ou na Discard Zone, resolve primeiro a carta de menor índice na respectiva zona. Entre habilidades simultâneas de uma mesma carta, utiliza-se a ordem em que foram definidas.

Triggers gerados durante a resolução de outro Trigger são adicionados ao final da fila; não interrompem o Trigger atual. Um Trigger pendente não resolve se sua carta de origem for destruída após ter sido enfileirado, salvo a exceção abaixo.

- No momento da ativação do Trigger, a carta deve estar em uma zona permitida por Where. Se a carta mudou de zona e deixou de atender a essa restrição, o Trigger não é ativado.
- Exceção: habilidades cujo próprio acontecimento de ativação é a destruição da carta de origem podem resolver mesmo após a destruição; a saída de campo causada por esse acontecimento não invalida o Trigger. Para essa exceção, os requisitos de zona relativos à destruição são avaliados em relação à origem no momento do acontecimento.

## 10. Condições de vitória e derrota

- A destruição da Legend resulta na derrota de seu proprietário e na vitória do adversário.
- Se um mesmo efeito destruir ambas as Legends simultaneamente, a partida termina empatada. Se forem destruídas por efeitos consecutivos, vence o jogador que destruiu primeiro a Legend adversária; não se prossegue para uma segunda destruição após o fim da partida.
- Um jogador não perde por tentar comprar uma carta quando seu deck está vazio. A compra é ignorada e o turno prossegue.
- Não há outras condições de vitória por regra geral na versão inicial.

## 11. Pendências

Os itens abaixo ainda não constituem regras:

- Ordem dos demais efeitos de END em relação às condições especiais.
- SELECTABLE_FREE: tratamento de golpes restantes quando o alvo é destruído antes deles.
- Fusão: ordem de inserção dos materiais, suas pilhas e Equipments na Discard Zone e momento de processamento de seus Triggers.
- Movimentação: destino do Equipment e limpeza de estado quando um Actor retorna à mão; destino da pilha e recursos em outras formas de saída do campo.
- Ink: regras de propriedade do descarte em caso de mudança de controlador e nome definitivo do descarte de Ink.
- Habilidades: reinício dos limites ao mudar de zona fora do campo.
- Critério operacional de simultaneidade para efeitos diferentes de dano em área que podem destruir ambas as Legends.
- Combate: condições específicas que podem cancelar um ataque já declarado, sem introduzir interrupções ou comandos de resposta durante a resolução.
