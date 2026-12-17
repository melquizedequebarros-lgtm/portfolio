# Ideavante · site da Edição Zero (versão de teste)

Site estático com a revista para folhear (efeito pageflip), página de privacidade e página 404. Não tem servidor, banco de dados nem senhas: tudo aqui é público.

## Publicar no GitHub Pages

1. Crie um repositório novo no GitHub (ex.: `ideavante`), público.
2. Na página do repositório, clique em **Add file › Upload files** e arraste **todo o conteúdo desta pasta** (inclusive o arquivo `.nojekyll`). Clique em **Commit changes**.
3. Vá em **Settings › Pages**. Em **Source**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
4. Na mesma tela, marque **Enforce HTTPS** quando a opção aparecer.
5. Em 1 a 2 minutos o site fica no ar em `https://SEU-USUARIO.github.io/ideavante/`.

## O que editar

Só o arquivo `assets/js/config.js`:

- `cadastroUrl`: o link do formulário de cadastro (precisa começar com `https://`). Vazio = mostra "O cadastro abre em breve".
- `emailContato`: o e-mail da revista. Vazio = esconde o link de contato.
- `paginas`: a lista das páginas da revista, na ordem.

Também troque `[DATA DE PUBLICAÇÃO]`, `[NOME DO SERVIÇO]` e `[E-MAIL DA REVISTA]` em `privacidade.html`.

## Atualizar as páginas da revista

As páginas ficam em `pages/` (p01.webp a p14.webp). Para trocar uma página, envie a imagem nova com o mesmo nome.

Antes de divulgar, confira que nenhuma página tem texto entre colchetes, como `[DATA DA CHECAGEM]`, ou espaços de print vazios.

## PDF da edição

O arquivo fica em `assets/pdf/ideavante-edicao-zero.pdf`. Para atualizar, envie o PDF novo com o mesmo nome. A última página tem o espaço para o QR code e o endereço do site.

## Página 404

O link "Ir para a Ideavante" aponta para `/`. Se o site ficar em `usuario.github.io/ideavante/`, troque `href="/"` por `href="/ideavante/"` no `404.html`.

## Segurança

- Nada de senha, token ou chave em nenhum arquivo: o repositório é público.
- Política de segurança de conteúdo (CSP): o site só carrega arquivos dele mesmo. Não há scripts de terceiros, rastreadores ou fontes externas.
- A biblioteca de folhear (`page-flip` 2.0.7, licença MIT) e a fonte Archivo (licença OFL) estão dentro do projeto, sem depender de CDN.
- Links externos só abrem se começarem com `https://`.
