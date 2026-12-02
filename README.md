# Site da Neuron: Data Science & Artificial Intelligence

Site da **Neuron**, entidade estudantil de Data Science & Artificial Intelligence da FEA-RP, Universidade de São Paulo, Ribeirão Preto.

- **Site no ar:** https://caroliny5.github.io/neuron-site/
- **Instagram:** [@neurondsai](https://www.instagram.com/neurondsai/)

O site é feito só com HTML, CSS e um pouco de JavaScript. **Não precisa instalar nada, nem usar programação avançada, nem qualquer ferramenta de IA** para editar: dá pra fazer tudo pelo navegador, aqui no GitHub.

---

## Estrutura dos arquivos

| Arquivo | O que tem | Quando mexer |
|---|---|---|
| `index.html` | **Todo o texto do site**: sobre, eventos, posts, contatos | Quase sempre é aqui |
| `css/style.css` | Cores, fontes, tamanhos e espaçamentos | Mudar o visual |
| `js/main.js` | Animação da bolinha na logo | Raramente |
| `assets/logo.svg` | Logo da Neuron em vetor (também é o ícone da aba) | Trocar a logo |
| `COMO-EDITAR.md` | Receitas passo a passo (adicionar evento, post, etc.) | Leia antes de editar |
| `.nojekyll` | Arquivo técnico do GitHub Pages | Não apague |

---

## Como editar (pelo navegador, sem instalar nada)

1. Abra o arquivo que quer mudar (normalmente `index.html`).
2. Clique no **ícone de lápis** (✏️ "Edit this file") no canto superior direito.
3. Use **Ctrl+F** para achar o trecho. Cada parte do site tem um comentário `SEÇÃO: ...` (ex.: `SEÇÃO: EVENTOS`).
4. Troque o texto, tomando cuidado para **não apagar os sinais `<` e `>`** das tags.
5. Clique em **Commit changes...**, escreva uma frase curta dizendo o que mudou (ex.: "Adiciona evento de março") e confirme.
6. Em 1 a 2 minutos o site no ar é atualizado sozinho.

> Errou alguma coisa? Nada se perde. Na aba **History** de cada arquivo dá pra ver e restaurar qualquer versão anterior. Veja "Desfazer uma mudança" em `COMO-EDITAR.md`.

Receitas prontas (adicionar evento, post, área, trocar cores, etc.) estão em **[COMO-EDITAR.md](COMO-EDITAR.md)**.

### Ver as mudanças antes de publicar (opcional)

Baixe o projeto (botão verde **Code → Download ZIP**), descompacte e abra o `index.html` com dois cliques. Ele abre no navegador do seu computador. Edite os arquivos com qualquer editor de texto (o [VS Code](https://code.visualstudio.com/) é gratuito e ajuda bastante) e atualize a página para ver o resultado.

---

## Como o site vai pro ar (GitHub Pages)

O site é publicado de graça pelo **GitHub Pages**, direto da branch `main`. Toda mudança salva na `main` atualiza o site sozinha.

Se um dia precisar configurar de novo:

1. Vá em **Settings → Pages**.
2. Em **Source**, escolha **Deploy from a branch**.
3. Em **Branch**, escolha `main` e a pasta `/ (root)`, e clique em **Save**.
4. O endereço aparece no topo dessa página depois de 1 a 2 minutos.

O GitHub Pages grátis só funciona em repositórios **públicos**.

**Domínio próprio** (ex.: `neuron.com.br`): em **Settings → Pages → Custom domain**, digite o domínio e siga as instruções do GitHub para configurar o DNS no site onde o domínio foi comprado.

---

## Adicionar pessoas para editar (colaboradores)

1. Vá em **Settings → Collaborators** (no menu da esquerda: "Collaborators and teams" ou "Collaborators").
2. Clique em **Add people**.
3. Digite o usuário do GitHub ou o e-mail da pessoa e confirme.
4. A pessoa recebe um convite por e-mail e precisa **aceitar** para conseguir editar.

Só quem é **dono** do repositório (ou administrador, numa organização) pode adicionar colaboradores. Para tirar alguém, use o mesmo menu e clique em **Remove**.

---

## Passar o projeto adiante (importante para a continuidade)

Hoje o repositório está na conta pessoal de quem criou. Para a Neuron não depender de uma pessoa só, o recomendado é:

### Opção recomendada: criar uma organização da Neuron no GitHub

1. No GitHub, clique na sua foto → **Your organizations** → **New organization** → plano **Free**.
2. Dê um nome (ex.: `neurondsai`) e use o e-mail da entidade (`neuron.dsai@gmail.com`).
3. Convide os membros da diretoria como **Owners** (donos), pra sempre ter mais de um responsável.
4. No repositório, vá em **Settings → General**, role até **Danger Zone → Transfer ownership** e transfira para a organização.

Depois da transferência, o endereço do site muda para `https://NOME-DA-ORGANIZACAO.github.io/neuron-site/`. Os links antigos do repositório são redirecionados automaticamente. Se quiser que o site fique em `https://NOME-DA-ORGANIZACAO.github.io/` (sem o `/neuron-site`), renomeie o repositório para `NOME-DA-ORGANIZACAO.github.io`.

### Opção simples: transferir para outra pessoa

Em **Settings → General → Danger Zone → Transfer ownership**, digite o usuário do GitHub da nova pessoa responsável.

---

## Créditos

Logo e conteúdo: Neuron DS&AI. Fontes: [Questrial](https://fonts.google.com/specimen/Questrial) e [Inter](https://fonts.google.com/specimen/Inter), do Google Fonts.
