# 🚀 Instruções para Publicação do Site

## Opção 1: GitHub Pages (Recomendado - Gratuito)

### Passo a Passo:

1. **Criar conta no GitHub** (se não tiver):
   - Acesse: https://github.com
   - Clique em "Sign up"
   - Crie sua conta gratuita

2. **Criar novo repositório**:
   - Clique no botão "+" no canto superior direito
   - Selecione "New repository"
   - Nome sugerido: `saude-mental-adolescentes`
   - Marque como "Public"
   - Clique em "Create repository"

3. **Fazer upload dos arquivos**:
   - Na página do repositório, clique em "uploading an existing file"
   - Arraste todos os arquivos da pasta `saude-mental-site`
   - Ou use "choose your files" para selecionar:
     - index.html
     - style.css
     - script.js
     - README.md
     - Pasta images/ (com todas as imagens)

4. **Fazer commit**:
   - Escreva uma mensagem como "Adicionar site de saúde mental"
   - Clique em "Commit changes"

5. **Ativar GitHub Pages**:
   - Vá em "Settings" (aba no topo do repositório)
   - Role para baixo até "Pages" no menu lateral
   - Em "Source", selecione "Deploy from a branch"
   - Escolha "main" branch
   - Clique em "Save"

6. **Acessar seu site**:
   - Aguarde alguns minutos
   - Seu site estará disponível em:
   - `https://seuusuario.github.io/saude-mental-adolescentes`

---

## Opção 2: Netlify (Mais Simples - Gratuito)

### Passo a Passo:

1. **Acessar Netlify**:
   - Vá para: https://netlify.com
   - Clique em "Sign up" (pode usar conta do GitHub)

2. **Deploy por drag-and-drop**:
   - Na página inicial, você verá uma área escrita "Want to deploy a new site without connecting to Git? Drag and drop your site output folder here"
   - Arraste a pasta `saude-mental-site` inteira para essa área

3. **Site publicado**:
   - O Netlify automaticamente fará o deploy
   - Você receberá uma URL aleatória como: `https://amazing-name-123456.netlify.app`
   - Pode personalizar o nome nas configurações

---

## Opção 3: Vercel (Para Desenvolvedores - Gratuito)

### Passo a Passo:

1. **Acessar Vercel**:
   - Vá para: https://vercel.com
   - Clique em "Sign up" (recomendo usar conta do GitHub)

2. **Importar projeto**:
   - Clique em "New Project"
   - Se já subiu no GitHub, pode importar de lá
   - Ou faça upload manual dos arquivos

3. **Deploy automático**:
   - Vercel fará deploy automaticamente
   - Receberá uma URL como: `https://projeto.vercel.app`

---

## 📋 Checklist Antes da Publicação

- [ ] Todos os arquivos estão na pasta correta
- [ ] Imagens estão carregando corretamente
- [ ] Site funciona localmente
- [ ] README.md está incluído
- [ ] Não há links quebrados

---

## 🔧 Testando Localmente Antes de Publicar

### Método 1: Python (se tiver instalado)
```bash
cd saude-mental-site
python -m http.server 8000
```
Acesse: http://localhost:8000

### Método 2: Node.js (se tiver instalado)
```bash
npx serve saude-mental-site
```

### Método 3: Extensão do VS Code
- Instale "Live Server"
- Clique direito no index.html
- "Open with Live Server"

---

## 🎯 Dicas Importantes

### Para GitHub Pages:
- ✅ Gratuito e confiável
- ✅ URL personalizada possível
- ✅ Integração com Git
- ⚠️ Requer conhecimento básico de Git

### Para Netlify:
- ✅ Mais simples (drag-and-drop)
- ✅ Deploy instantâneo
- ✅ Boa para iniciantes
- ✅ Formulários funcionam

### Para Vercel:
- ✅ Muito rápido
- ✅ Boa para projetos técnicos
- ✅ Analytics incluído
- ⚠️ Mais voltado para desenvolvedores

---

## 🆘 Resolução de Problemas

### Site não carrega:
- Verifique se o arquivo se chama exatamente `index.html`
- Confirme que todos os arquivos foram enviados
- Aguarde alguns minutos após o deploy

### Imagens não aparecem:
- Verifique se a pasta `images/` foi enviada
- Confirme que os nomes dos arquivos estão corretos
- Verifique se não há espaços nos nomes dos arquivos

### Jogo não funciona:
- Confirme que o arquivo `script.js` foi enviado
- Verifique se não há erros no console do navegador (F12)

---

## 📞 Suporte

Se tiver dificuldades:
1. Verifique se seguiu todos os passos
2. Teste localmente primeiro
3. Consulte a documentação da plataforma escolhida
4. GitHub Pages: https://docs.github.com/pages
5. Netlify: https://docs.netlify.com
6. Vercel: https://vercel.com/docs

---

**🎉 Parabéns! Seu site estará online e acessível para o mundo todo!**

