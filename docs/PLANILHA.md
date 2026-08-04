# Planilha do catálogo

## Planilha da loja (usar esta)

https://docs.google.com/spreadsheets/d/1p1hGgHx7qRb5DYCwg_QDBpQIMX_IIJTVmGR95o4P618/edit?usp=sharing

Ela precisa estar como **Qualquer pessoa com o link → Leitor** (já funciona para o site ler em CSV).

## Setup inicial (1x) — colar os produtos

1. Abra a planilha acima (conta `pedrovongal@gmail.com`).
2. Abra também o modelo preenchido (cópia de apoio):  
   https://docs.google.com/spreadsheets/d/1N0VPKTEX9IavReg2WPh7YXpyFV_cFrGmRk2XEQ5Kf1I/edit
3. No modelo: selecione tudo (`Ctrl+A`) → copiar.
4. Na planilha da loja: clique em A1 → colar.
5. Pronto. Em ~1 minuto o site passa a usar esses dados.

Ou: **Arquivo → Importar → Upload** do arquivo `docs/planilha-modelo.csv` → “Substituir planilha”.

## Como a sogra cadastra no dia a dia

Só preencher uma linha nova:

| id | nome | categoria | preco | imagem | tag | descricao |
|----|------|-----------|-------|--------|-----|-----------|
| bri-010 | Brinco X | Brincos | 45.90 | link da foto | Novidade | texto curto |

Categorias: `Colares` · `Brincos` · `Pulseiras` · `Anéis` · `Conjuntos`  
Tag (opcional): `Novidade` · `Mais Vendido`

### Fotos
1. Subir no Google Drive  
2. Compartilhar “qualquer pessoa com o link”  
3. Colar o link na coluna `imagem`

Não precisa fazer deploy para peça nova — só salvar a planilha.
