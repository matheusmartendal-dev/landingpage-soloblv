# Solo Blvd. — Landing Page Editorial & Portfolio Imobiliário

Seja bem-vindo ao repositório da Landing Page oficial do **Solo Blvd.**, um empreendimento residencial de altíssimo padrão localizado em São José, SC. 

Esta é uma página institucional desenvolvida com foco total na estética **editorial premium**, inspirada nos layouts modernistas de revistas de arquitetura suíças. O objetivo é transmitir sofisticação, exclusividade e atenção obsessiva aos detalhes desde o primeiro contato visual.

---

## 🎨 O Conceito de Design & Visual

A concepção deste projeto foge das landing pages tradicionais de vendas. Criamos uma experiência imersiva e de ritmo visual desacelerado, caracterizada por:

1. **Paleta de Próxima Geração (`#111111` & `#1C1C1C`)**: 
   - A base é um preto profundo e sofisticado (`#111111`), adornado com linhas finas e sutis em tom champanhe/off-white (`#D8D8D2/10`).
   - Sob medida, as **Seções `/ 03` (Diferenciais)** e **`/ 05` (Plantas)** receberam um revestimento em tom de **cinza escuro acetinado (`#1C1C1C`)**. Essa variação de tom quebra a monotonia visual e funciona como um marcador de contraste elegante em todas as telas (Web, Tablet e Celular).
2. **Ajuste Cirúrgico de Fotografia (Foco no Mobile)**: 
   - O edifício do Solo Blvd. possui uma fachada marcante. Para garantir que ela ficasse perfeitamente enquadrada em telas portáteis, a imagem de plano de fundo do cabeçalho foi ajustada com `object-[62%_center]` no celular e `md:object-right` em telas maiores. Isso posiciona o foco da imagem exatamente à direita da região de texto principal, evitando cortes desajeitados do topo do prédio.
3. **Mapeamento de Linhas Grid (Wireframe Invisível)**: 
   - Elementos estruturais de guias no painel de fundo (linhas finas verticais e bordas emolduradas fixas) trazem simetria física, imitando plantas arquitetônicas estáticas.
4. **Acabamentos Tipográficos**:
   - Uso de tipografia elegante e espaçada (`tracking-widest`), números de seções sequenciados (`/ 01`, `/ 02`...) e indicadores animados de interação com `motion`.

---

## 🗂️ Fluxo de Seções da Landing Page

A LP está estruturada de forma lógica para conduzir o possível comprador em um ato de contemplação:

* **`/ 01` - Solo Blvd. (Hero)**: Introdução marcante com chamada minimalista e a imagem de fachada perfeitamente ajustada para a direita nos celulares.
* **`/ 02` - Características (Specs)**: Três colunas limpas resumindo as principais especificações técnicas do empreendimento físico.
* **`/ 03` - Conceito (Concept)**: Um espaço de escrita focado na inspiração musical e editorial do projeto (com fundo suave em tom `#1C1C1C`).
* **`/ 04` - Galeria Dinâmica (Modern Carousel)**: Carrossel horizontal deslizante de imagens realistas de alta definição.
* **`/ 05` - Diferenciais**: Detalhamento técnico e exclusivo das comodidades singulares com fundo `#1C1C1C`.
* **`/ 06` - Localização (Nearby)**: Interface geográfica estilizada com locais essenciais de São José, SC e badges de plantão ativo.
* **`/ 07` - Plantas (Floor Plans)**: Mostruário de plantas imobiliárias detalhadas com seções de specs individuais.
* **`/ 08` - Contato (Form)**: Formulário minimalista de agendamento de visitas off-line ou atendimento imediato via corretor.

---

## 🔒 Proteção Ambiental (`.env`) & Git

Neste projeto, prezamos muito pela segurança de chaves de API e variáveis ambientais privadas (como chaves de acesso a interfaces inteligentes e APIs do Google). Nenhuma informação confidencial é compartilhada ou rastreada publicamente.

### Como a proteção foi estabelecida:

1. **Ignorando Arquivos Confidenciais (`.gitignore`)**:
   Implementamos regras estritas no arquivo `.gitignore` localizado na raiz do projeto para evitar envios indesejados ao Git:
   ```gitignore
   # Bloqueia qualquer arquivo que comece com .env (ex: .env, .env.local, .env.production)
   .env*
   
   # Abre exceção apenas para o arquivo de exemplo estrutural (nosso guia público)
   !.env.example
   ```
   Isso garante que cada desenvolvedor possa criar seu próprio arquivo local `.env` sem correr o risco de enviá-lo ao GitHub.

2. **O Arquivo de Modelo (`.env.example`)**:
   Publicamos apenas a estrutura inofensiva das variáveis exigidas para guiar novas instalações. O `.env.example` instalado na raiz do projeto contém:
   ```env
   # GEMINI_API_KEY: Requerido para chamadas de API de IA do Gemini.
   GEMINI_API_KEY="MY_GEMINI_API_KEY"
   
   # APP_URL: URL onde o aplicativo está hospedado no ecossistema de produção.
   APP_URL="MY_APP_URL"
   ```

### Prática recomendada em ambiente de desenvolvimento:
Para rodar as integrações, crie um arquivo local no seu computador chamado `.env` e configure suas variáveis privadas de trabalho nele:
```bash
cp .env.example .env
# Agora, substitua os valores fictícios de .env pelas chaves reais
```

---

## 🛠️ Tecnologias de Desenvolvimento

O ecossistema técnico foi configurado para garantir performance extrema e fluidez nas transições estéticas:

* **React 19 + TypeScript**: Garantia máxima de tipagem defensiva de código e desenvolvimento modular.
* **Vite 6**: Processo de build instantâneo sem sobrecarga de empacotamento.
* **Tailwind CSS v4 & PostCSS**: Customizações elegantes baseadas em utilitários inline, sem dependência de folhas de estilo CSS pesadas e dispersas.
* **Motion (anteriormente Framer Motion)**: Gerenciamento refinado de microinterações físicas e orquestração de transições delicadas de entrada das seções (`FadeUp`).
* **Lucide React**: Biblioteca de vetores minimalistas de traço leve e elegante para botões de controle e navegação imobiliária.

---

## 🚀 Como Executar o Projeto Localmente

1. **Instale as dependências requisitadas**:
   ```bash
   npm install
   ```
2. **Execute o ambiente de desenvolvimento local na porta padrão (3000)**:
   ```bash
   npm run dev
   ```
3. **Crie a build otimizada de produção**:
   ```bash
   npm run build
   ```
4. **Execute a verificação de sanidade do linter de tipos**:
   ```bash
   npm run lint
   ```

---

*“Um manifesto arquitetônico traduzido em código limpo, de layout impecável e alta precisão estética.”*
