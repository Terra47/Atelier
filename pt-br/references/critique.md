# Crítica

Uma página pode passar em todas as verificações e ainda assim ser comum. Depois que a construção passar no `verify.mjs`, julgue a renderização contra o padrão de qualidade, corrija o que estiver fraco e diga com honestidade onde o resultado ficou.

## Quando

| Profundidade | Crítica |
| --- | --- |
| Rápida | Uma olhada na renderização e no verificador. Sem notas |
| Padrão | Uma passada com notas e uma rodada de correções |
| Estúdio, ou ambição 2 ou 3 | Até duas rodadas: nota, correção, nota de novo |

## 1. Olhe antes de ler

Renderize com `node scripts/shoot.mjs <arquivo>` em 1440, 768 e 390, mais os estados que mudam a imagem (um menu aberto, o caminho do e-mail, um erro). Olhe as imagens por cinco segundos antes de ler qualquer código. Anote o que você viu primeiro, em segundo e em terceiro lugar.

## 2. Os testes

| Teste | Faça isto | O que ele encontra |
| --- | --- | --- |
| **Piscada** | Olhe por cinco segundos e diga para que serve a página e o que fazer nela | Uma primeira leitura fraca |
| **Olhos semicerrados** | Desfoque a vista ou veja a captura em tamanho pequeno. Existe uma forma dominante? | Falta de hierarquia, falta de momento |
| **Tons de cinza** | Imagine sem cor. Ainda funciona? | Estado ou significado transmitido só pela cor |
| **Troca** | Coloque o nome de um concorrente no título | Uma frase sem ponto de vista |
| **Remoção** | Remova um elemento por vez. Algo se perde? | Decoração e enchimento |
| **Polegar** | Na visão de 390, a ação principal é alcançável com um polegar? | Ações fora de alcance |
| **Zoom** | Texto a 200 por cento. Algo está cortado ou sobreposto? | Tamanhos fixos que quebram |

## 3. Meça o que o olho não vê

O `scripts/probe.mjs` lê uma captura de tela. As capturas mobile têm 500 de largura, com uma faixa cinza à direita, então acrescente `--crop=0,0,390,<altura>`.

```
node scripts/probe.mjs contrast <png> <x,y,w,h> <corDoTexto>   texto sobre uma imagem ou uma forma
node scripts/probe.mjs bands <png> [alturaMínima]              faixas vazias de uma única cor chapada
node scripts/probe.mjs palette <png> [quantidade]              cores dominantes e área cromática
```

- **Contraste:** use em todo título ou rótulo que fique sobre uma imagem, um gradiente ou uma forma desenhada, no ponto menor e no mais movimentado. O 5º percentil precisa de 4,5 para 1 para texto corrido e 3 para 1 para texto grande. Informe a região onde o texto fica e a cor dele. As próprias letras são ignoradas.
- **Faixas:** uma faixa chapada mais alta que o espaçamento entre seções é uma faixa morta. Ignore a faixa que termina no fim da captura quando a página for mais curta que a janela.
- **Paleta:** se a área cromática for grande fora de um momento de sangria total deliberado, olhe de novo. O destaque deve cobrir poucos por cento da tela.

## 4. A rubrica

Dê a cada critério nota 0, 1 ou 2 e escreva a evidência ao lado.

| Critério | 0 | 1 | 2 |
| --- | --- | --- | --- |
| **Função** | Não está claro para que serve a tela | Claro depois de ler | Claro em cinco segundos, a ação é óbvia |
| **Redução** | Tudo da tela antiga ainda está lá | Parte foi removida | Cada elemento merece seu lugar, e o que foi adiado tem um lugar mais adiante |
| **Momento** | Nenhum | Existe, mas divide a atenção | Uma coisa dominante e memorável que pertence a este produto |
| **Voz** | Genérica, passa no teste da troca | Palavras específicas, sem ponto de vista | Um ponto de vista, em uma só voz |
| **Contenção** | Muitos destaques, efeitos ou cores | Quase sempre discreta, com exceções | Um destaque, cromo discreto, riqueza só no momento |
| **Acabamento** | Defeitos visíveis: cortes, ilegibilidade, desalinhamento, faixa morta | Defeitos pequenos | Limpo em todas as larguras, estados presentes, contraste medido |

## 5. A barreira

| Ambição | Nota | Aprovação |
| --- | --- | --- |
| 1 Polir | Função, Contenção e Acabamento (6 pontos) | 5 ou mais e nenhum 0 |
| 2 Retrabalhar ou 3 Reinventar | Os seis (12 pontos) | 10 ou mais e nenhum 0 |

Se a barreira for atingida, pare. Não faça polimento numa página que já passa.

## 6. Corrija e dê nota de novo

1. Liste os achados com a evidência, na ordem do efeito que têm sobre a nota.
2. Corrija os principais. Cada correção nomeia o critério que ela eleva.
3. Renderize de novo, execute de novo o `verify.mjs` e o probe, e dê a nota outra vez.
4. Pare quando a barreira for atingida ou as rodadas acabarem.

Armadilhas:
- **Não decore para elevar Momento ou Voz.** Acrescentar efeitos reduz a Contenção. Se Momento ou Voz continuar em 0 na ambição 2 ou 3 depois da primeira rodada, o conceito é fraco. Volte à etapa de conceito e diga isso, em vez de polir.
- **Não eleve o Acabamento removendo a ideia.** Corrigir um defeito não deve achatar o design.
- **Não esconda uma falha.** Se um critério continuar baixo, relate.

## 7. Relatório

```
Crítica:      rodadas <n>   Barreira: <atingida | não atingida>
Notas:        função <n>  redução <n>  momento <n>  voz <n>  contenção <n>  acabamento <n>   (total <n> de <6 ou 12>)
Evidência:    <uma linha por critério>
Medido:       <resultados do probe: contraste, faixas, paleta>
Corrigido:    <o que mudou em cada rodada>
Restante:     <o que ainda está fraco e por quê>
Não visto:    <estados, larguras ou temas não renderizados>
```
