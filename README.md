# Site de Saúde Mental para Adolescentes

## 📋 Sobre o Projeto

Este é um site educativo e interativo sobre saúde mental para adolescentes, desenvolvido para o projeto "Paraná Faz Ciência" do Colégio Estadual Rocha Pombo, em Capanema/PR.

O site combina informações educativas baseadas em dados científicos com um jogo interativo de autocuidado, criando uma experiência envolvente e educativa para jovens.

## 🎯 Objetivos

- Educar adolescentes sobre problemas de saúde mental mais comuns
- Mostrar onde esses problemas se manifestam (escola, vida social, trabalho/estudo)
- Apresentar dados sobre faixas etárias mais afetadas
- Ensinar estratégias iniciais de autocuidado
- Gamificar o processo de autocuidado através de um jogo interativo

## 🚀 Funcionalidades

### Parte Educativa:
- **Introdução à Saúde Mental**: Visão geral acolhedora do tema
- **Problemas Psicológicos Comuns**: Ansiedade, depressão, TDAH, transtornos alimentares
- **Ambientes de Manifestação**: Escola, vida social, trabalho/estudo
- **Faixas Etárias**: Dados sobre quando os problemas começam a aparecer
- **Estratégias de Cuidado**: Respiração, journaling, atividade física, apoio social

### Jogo Interativo:
- **Avatar Personalizado**: Sistema de humor e bem-estar visual
- **Tarefas de Autocuidado**: 6 diferentes atividades com recompensas
- **Sistema de Moedas**: Economia virtual para motivar participação
- **Loja de Personalização**: Itens para melhorar o humor do avatar
- **Progresso Visual**: Barra de bem-estar que reflete o estado mental
- **Exercício de Respiração**: Modal interativo com guia visual

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e acessível
- **CSS3**: Design responsivo com gradientes e animações
- **JavaScript**: Lógica do jogo e interatividade
- **LocalStorage**: Persistência do progresso do jogador
- **Imagens IA**: Todas as imagens foram geradas especificamente para o projeto

## 📁 Estrutura do Projeto

```
saude-mental-site/
├── index.html          # Página principal
├── style.css           # Estilos e design responsivo
├── script.js           # Lógica do jogo e interatividade
├── images/             # Imagens geradas por IA
│   ├── saude_mental_introducao.png
│   ├── problemas_psicologicos.png
│   ├── manifestacao_problemas.png
│   ├── faixas_etarias.png
│   ├── estrategias_cuidado.png
│   └── avatar_padrao.png
└── README.md           # Esta documentação
```

## 🎮 Como Funciona o Jogo

### Sistema de Avatar:
- Avatar começa com humor "neutro" e 50% de bem-estar
- Humor muda conforme itens comprados na loja
- Bem-estar aumenta ao completar tarefas

### Tarefas Disponíveis:
1. **Exercício de Respiração** (5 moedas, +10 bem-estar)
2. **Escrever no Diário** (8 moedas, +15 bem-estar)
3. **Atividade Física** (10 moedas, +20 bem-estar)
4. **Meditação** (7 moedas, +18 bem-estar)
5. **Conversar com Amigos** (6 moedas, +12 bem-estar)
6. **Praticar Hobby** (9 moedas, +16 bem-estar)

### Sistema de Cooldown:
- Cada tarefa tem um tempo de espera após ser completada
- Previne spam e incentiva variedade nas atividades

### Loja de Personalização:
- **Humor Feliz** (10 moedas): Muda avatar para 😄
- **Energia Extra** (15 moedas): Muda avatar para ⚡
- **Tranquilidade** (12 moedas): Muda avatar para 🧘‍♀️
- **Confiança** (20 moedas): Muda avatar para 💪

## 🌐 Como Executar Localmente

### Opção 1: Servidor HTTP Simples (Python)
```bash
cd saude-mental-site
python3 -m http.server 8000
```
Acesse: http://localhost:8000

### Opção 2: Live Server (VS Code)
1. Instale a extensão "Live Server" no VS Code
2. Clique com botão direito no index.html
3. Selecione "Open with Live Server"

### Opção 3: Qualquer Servidor Web
O site é estático e funciona em qualquer servidor web.

## 🚀 Como Publicar na Web

### GitHub Pages (Gratuito):
1. Crie um repositório no GitHub
2. Faça upload dos arquivos do projeto
3. Vá em Settings > Pages
4. Selecione "Deploy from a branch" > "main"
5. Seu site estará disponível em: `https://seuusuario.github.io/nome-do-repositorio`

### Netlify (Gratuito):
1. Acesse https://netlify.com
2. Arraste a pasta do projeto para o Netlify
3. Seu site será publicado automaticamente
4. Você receberá uma URL única

### Vercel (Gratuito):
1. Acesse https://vercel.com
2. Conecte seu repositório GitHub
3. Deploy automático a cada commit

## 🎨 Design e Acessibilidade

### Paleta de Cores:
- **Primária**: Gradientes suaves (azul/roxo, verde/rosa)
- **Secundária**: Cores acolhedoras e não agressivas
- **Acentos**: Dourado para elementos de gamificação

### Responsividade:
- Layout adaptável para desktop, tablet e mobile
- Menu hambúrguer para dispositivos móveis
- Imagens responsivas

### Acessibilidade:
- Estrutura semântica HTML
- Contraste adequado de cores
- Navegação por teclado
- Textos alternativos em imagens

## 📊 Dados Científicos Utilizados

As informações do site são baseadas em dados de organizações como:
- Organização Pan-Americana da Saúde (OPAS/OMS)
- Ministério da Saúde do Brasil
- Estudos sobre saúde mental em adolescentes

### Principais Estatísticas:
- 50% das condições de saúde mental começam aos 14 anos
- Faixa de 10-19 anos representa 16% da carga global de doenças mentais
- Transtornos de ansiedade são os mais comuns em adolescentes

## 🤝 Contribuições

Este projeto foi desenvolvido como parte do "Paraná Faz Ciência" e está disponível para uso educacional.

### Possíveis Melhorias Futuras:
- Sistema de conquistas/badges
- Mais exercícios interativos
- Integração com calendário
- Sistema de lembretes
- Modo escuro
- Mais opções de personalização do avatar

## 📞 Suporte

Para dúvidas sobre o projeto, entre em contato com:
- Colégio Estadual Rocha Pombo - Capanema/PR
- Projeto "Paraná Faz Ciência"

## 📄 Licença

Este projeto é de uso educacional e foi desenvolvido para fins acadêmicos no âmbito do "Paraná Faz Ciência".

---

**Desenvolvido com 💚 para promover a saúde mental dos adolescentes**

