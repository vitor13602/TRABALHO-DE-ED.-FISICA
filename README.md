# Corrida de Revezamento - Apresentação Interativa

Uma apresentação moderna e responsiva sobre corrida de revezamento para a disciplina de Educação Física - Turma 8°C.

## Sobre o Projeto

Este projeto é um trabalho escolar apresentando informações sobre corrida de revezamento, incluindo:
- Informações sobre os integrantes do grupo
- Regras básicas da modalidade
- Sequência de execução
- História do revezamento
- Benefícios do esporte
- Conclusões

**Alunos**: Vitor Hugo Nogueira, Jhones, João Pedro  
**Professora**: Carol  
**Turma**: 8°C

## Características

✨ **Moderno e Responsivo**
- Design otimizado para desktop, tablet e mobile
- Gradientes e animações suaves
- Interface intuitiva e amigável

🎯 **7 Slides Interativos**
1. Capa - Apresentação do grupo
2. Equipe - Integrantes do projeto
3. Regras - Regras básicas da corrida
4. Sequência - Ordem e execução
5. História - Origem e evolução da modalidade
6. Benefícios - Vantagens do revezamento
7. Conclusão - Reflexões finais

🎮 **Funcionalidades**
- Navegação com setas (esquerda/direita)
- Auto-play de slides
- Clique nos indicadores para pular para um slide específico
- Controle play/pause
- Indicador de slide atual

## Tecnologias Utilizadas

- **Next.js 16** - Framework React com SSR
- **TypeScript** - Tipagem estática
- **Tailwind CSS v4** - Estilização com utility classes
- **React Hooks** - useEffect, useState
- **Lucide React** - Ícones SVG

## Como Instalar

### Opção 1: Clonar com shadcn CLI (Recomendado)

\`\`\`bash
npx shadcn@latest init -d

# Copie os arquivos do repositório para seu projeto
\`\`\`

### Opção 2: Clonar Manualmente

\`\`\`bash
git clone <seu-repositorio-url>
cd relay-race-slide
npm install
npm run dev
\`\`\`

O projeto estará disponível em `http://localhost:3000`

## Estrutura do Projeto

\`\`\`
├── app/
│   ├── layout.tsx          # Layout raiz
│   ├── page.tsx            # Página principal (slides)
│   └── globals.css         # Estilos globais
├── public/
│   ├── images/
│   │   ├── cover-relay.jpg     # Imagem da capa
│   │   ├── runners.jpg         # Imagem dos corredores
│   │   ├── baton-pass.jpg      # Imagem do passe do bastão
│   │   ├── track.jpg           # Imagem da pista
│   │   └── training.jpg        # Imagem do treinamento
│   └── [outros arquivos]
├── package.json
├── tsconfig.json
└── next.config.mjs
\`\`\`

## Como Usar

1. **Navegação com Setas**: Clique nas setas da barra de controle para ir ao slide anterior ou próximo
2. **Auto-play**: O slideshow avança automaticamente a cada 5 segundos
3. **Controle Manual**: Clique no botão play/pause para iniciar ou pausar o auto-play
4. **Pular para Slide**: Clique nos indicadores redondos para ir direto a um slide específico

## Animações

O projeto inclui várias animações suaves:
- Fade-in ao carregar os slides
- Slide-in para elementos
- Bounce para ícones
- Hover effects interativos

## Customização

### Mudar Cores

Edite as cores no arquivo `app/globals.css` e em `app/page.tsx`:
- `from-orange-500` - cor primária
- `from-slate-900` - cor de fundo
- `from-black` - cor escura

### Adicionar Mais Slides

Adicione um novo objeto no array `slides` em `app/page.tsx` e crie um componente correspondente.

### Alterar Tempo de Auto-play

No arquivo `app/page.tsx`, na linha do `setTimeout`, altere o valor de `5000` (5 segundos) para o tempo desejado em milissegundos.

## Deploy

### Deploy no Vercel

1. Faça push do código para GitHub
2. Vá para [vercel.com](https://vercel.com)
3. Clique em "New Project"
4. Selecione seu repositório
5. Clique em "Deploy"

O projeto estará online em alguns minutos!

### Deploy em Outro Servidor

\`\`\`bash
npm run build
npm start
\`\`\`

## Navegadores Compatíveis

- Chrome (versão recente)
- Firefox (versão recente)
- Safari (versão recente)
- Edge (versão recente)

## Licença

Projeto escolar - 2025

## Autor

Desenvolvido com ❤️ para o trabalho de Educação Física - Turma 8°C

---

**Dúvidas ou sugestões?** Entre em contato com o grupo!
\`\`\`

```json file="" isHidden
