# Conferência de Estoque

App web (funciona no Chrome do Android, pode ser instalado na tela inicial) para conferir produtos contra uma lista de estoque em PDF.

1. **Carregar PDF** – o app lê o texto do PDF e monta a lista para conferência.
2. **Abrir câmera** – aponte para o código de barras da caixa (ou use *Texto impresso* para ler o lote escrito na etiqueta).
3. Se o lote estiver no PDF aparece um **✓ verde** com produto, validade e "conferido X de Qtd"; se não estiver, um **✗ vermelho**. Depois de 2 segundos (ajustável) a câmera é liberada para o próximo produto.

## Qual campo é conferido
- **Relatório "Itens do Estoque"** (linhas `VAL: … LOTE: … QTD: …` abaixo de cada produto): confere pelo **LOTE**. Cada lote é um item, com a quantidade do PDF.
- **Tabela com cabeçalho** (ex.: `modelo-estoque.pdf` / `.xlsx`): confere pela coluna **Lote**; se não houver, pela coluna **ID** / Código / EAN.
- Outro formato: usa todos os números com 4+ dígitos.

## Lote e código GS1
- As caixas costumam ter um código GS1 (DataMatrix ou GS1-128) com GTIN, validade e lote juntos. O app extrai o lote (campo `10`) desse código.
- Muitos lotes no relatório vêm com um `10` a mais na frente (o prefixo do GS1 gravado junto). O app aceita o lote com ou sem esse `10`: `10R45514534` = `R45514534`.
- Em modo lote, o EAN/UPC da caixa (só código do produto) é ignorado, para não dar vermelho por engano.
- Lotes vazios no PDF (ex.: só `10`) aparecem com ⚠️ e não podem ser conferidos.
- Para conferir duas caixas do mesmo lote, espere ~2 s entre uma leitura e outra.

Extras: digitação manual do código, lanterna, lista de pendentes, histórico de leituras, exportação em CSV. Tudo fica salvo no próprio celular.

## Observações
- A câmera só funciona em página **https** (ex.: GitHub Pages).
- O PDF precisa ter texto selecionável. PDF escaneado (só imagem) não funciona.
- Em códigos só numéricos, zeros à esquerda são ignorados (ex.: `001234` = `1234`). Dá para desligar em *Ajustes*.
- Código de barras usa o leitor nativo do Chrome (BarcodeDetector) e, se não houver, a biblioteca ZXing. O modo número impresso usa Tesseract.js (baixa ~10 MB na primeira vez).
