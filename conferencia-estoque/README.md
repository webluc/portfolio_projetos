# Conferência de Estoque

App web (funciona no Chrome do Android, pode ser instalado na tela inicial) para conferir produtos contra uma lista de estoque em PDF.

1. **Carregar PDF** – o app lê o texto do PDF e guarda todos os números (códigos) com pelo menos 4 dígitos.
2. **Abrir câmera** – aponte para o código de barras do produto (ou use o modo *Número impresso* para ler um número escrito na etiqueta).
3. Se o número estiver no PDF aparece um **✓ verde**; se não estiver, um **✗ vermelho**. Depois de 2 segundos (ajustável) a câmera é liberada para o próximo produto.

Extras: digitação manual do código, lanterna, lista de pendentes, histórico de leituras, exportação em CSV. Tudo fica salvo no próprio celular.

## Observações
- A câmera só funciona em página **https** (ex.: GitHub Pages).
- O PDF precisa ter texto selecionável. PDF escaneado (só imagem) não funciona.
- Zeros à esquerda são ignorados na comparação (ex.: `001234` = `1234`; EAN `0789…` = `789…`). Dá para desligar em *Ajustes*.
- Código de barras usa o leitor nativo do Chrome (BarcodeDetector) e, se não houver, a biblioteca ZXing. O modo número impresso usa Tesseract.js (baixa ~10 MB na primeira vez).
