// Lê a pasta "images.png" e gera o arquivo "lista.js" com as skins.
// Uso: node gerar-lista.js   (rode no terminal do VS Code sempre que
// adicionar, remover ou renomear uma foto)
//
// Formato do nome do arquivo: "01 Nome da Skin.png"
// - o número define a ordem
// - o texto depois do número vira o nome que aparece no site

const fs = require("fs");
const path = require("path");

const PASTA = path.join(__dirname, "images.png");
const SAIDA = path.join(__dirname, "lista.js");
const EXTENSOES = /\.(png|jpe?g|webp|gif)$/i;

if (!fs.existsSync(PASTA)) {
  console.error('Pasta "images.png" não encontrada ao lado deste arquivo.');
  process.exit(1);
}

const arquivos = fs
  .readdirSync(PASTA)
  .filter((f) => EXTENSOES.test(f))
  .sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true }));

const linhas = arquivos.map((arquivo) => {
  const nome = arquivo
    .replace(EXTENSOES, "")
    .replace(/^\d+\s*[-_.]?\s*/, "")
    .trim();
  return `  { nome: ${JSON.stringify(nome)}, arquivo: ${JSON.stringify(arquivo)} }`;
});

const conteudo =
  "// Gerado automaticamente por gerar-lista.js. Não edite à mão.\n" +
  "const SKINS = [\n" +
  linhas.join(",\n") +
  (linhas.length ? "\n" : "") +
  "];\n";

fs.writeFileSync(SAIDA, conteudo, "utf8");
console.log(`${arquivos.length} skin(s) encontrada(s). Arquivo lista.js atualizado.`);
