# Acervo — Gestão de Datasets

Sistema full-stack desenvolvido para catalogação, organização, auditoria e reaproveitamento de datasets de **vídeos e imagens** voltados para pesquisa e treinamento de modelos em Visão Computacional.

---

## Estrutura de Pastas do Projeto

```text
Trabalho_Final_PA/
├── backend/                          # API REST em Python (FastAPI + SQLAlchemy)
│   ├── app/
│   │   ├── modules/                  # Arquitetura Modular por Domínio
│   │   │   ├── datasets/             # Gestão de Datasets (CRUD e métricas)
│   │   │   │   ├── constants.py      # Enum de licenças e constantes
│   │   │   │   ├── routes.py         # Endpoints HTTP (/datasets)
│   │   │   │   ├── schemas.py        # Contratos Pydantic (Entrada/Saída)
│   │   │   │   └── service.py        # Regras de negócio e queries ORM
│   │   │   ├── file/                 # Gestão de Arquivos Físicos
│   │   │   │   ├── constants.py      # Enum de tipos de mídia (video/image)
│   │   │   │   ├── routes.py         # Endpoints HTTP (/files)
│   │   │   │   ├── schemas.py        # Contratos Pydantic
│   │   │   │   └── service.py        # Regras de negócio
│   │   │   └── datasets_files/       # Tabela Associativa, Upload e Reaproveitamento
│   │   │       ├── constants.py      # Diretório de uploads e extensões permitidas
│   │   │       ├── routes.py         # Endpoints HTTP (/dataset-files)
│   │   │       ├── schemas.py        # Contratos Pydantic
│   │   │       └── service.py        # Upload físico e importação sem duplicação
│   │   ├── shared/
│   │   │   └── models.py             # Modelos relacionais SQLAlchemy ORM
│   │   ├── database.py               # Conexão SQLite e gerenciamento de sessão
│   │   └── main.py                   # Inicialização da API e configuração de CORS
│   ├── uploads/                      # Armazenamento local dos arquivos enviados
│   ├── acervo.db                     # Banco de dados SQLite
│   ├── Dockerfile                    # Imagem Docker da API
│   ├── .dockerignore
│   └── requirements.txt              # Dependências Python
├── frontend/                         # Aplicação Web SPA (React + TypeScript)
│   ├── src/
│   │   ├── components/               # Componentes reutilizáveis (Formulários, Tabelas, Toast)
│   │   ├── data/                     # Constantes e listas estáticas (Licenças)
│   │   ├── hooks/                    # Hooks customizados (useToast)
│   │   ├── pages/                    # Páginas da aplicação
│   │   ├── services/                 # Comunicação HTTP com a API (fetch)
│   │   ├── types/                    # Tipagens TypeScript
│   │   └── utils/                    # Utilitários (Extração de resolução de mídia)
│   ├── Dockerfile                    # Build multi-stage com Nginx para produção
│   ├── nginx.conf                    # Configuração de roteamento SPA
│   ├── .dockerignore
│   ├── .prettierrc                   # Padronização de código Frontend
│   └── package.json
├── .vscode/
│   └── settings.json                 # Configuração automática de formatação ao salvar
├── .prettierrc                       # Padronização de código Geral
├── docker-compose.yml                # Orquestração dos containers
└── README.md
```

---

## Tecnologias Utilizadas

### Backend

- **Python 3.11** & **FastAPI**: Framework assíncrono de alta performance com documentação automática via OpenAPI/Swagger.
- **SQLAlchemy 2.1 (ORM)**: Mapeamento objeto-relacional com suporte a relacionamentos e integridade referencial (`ON DELETE CASCADE`).
- **SQLite**: Banco de dados relacional embutido com suporte a chaves estrangeiras e restrições de unicidade.
- **Pydantic v2**: Validação rigorosa de dados de entrada e serialização de respostas.
- **Python-Multipart**: Processamento de uploads de arquivos (`multipart/form-data`).

### Frontend

- **React 19** & **TypeScript**: Interface reativa com tipagem estática.
- **Vite**: Bundler ultrarrápido para desenvolvimento e build de produção.
- **Styled-Components**: Estilização modular baseada em componentes e variáveis CSS globais.
- **React Router**: Navegação entre telas SPA.

---

## Extensões Recomendadas do VS Code

Para manter a padronização de código, linting e produtividade durante o desenvolvimento, instale as seguintes extensões no Visual Studio Code:

1. **ESLint** (`dbaeumer.vscode-eslint`) — Análise estática e detecção de erros em TypeScript/React.
2. **Prettier - Code formatter** (`esbenp.prettier-vscode`) — Formatação automática do frontend, JSON, YAML e Markdown.
3. **Python** (`ms-python.python`) — Suporte completo a ambientes virtuais (`venv`), IntelliSense e depuração.
4. **Black Formatter** (`ms-python.black-formatter`) — Formatador oficial de código Python (equivalente ao Prettier no backend).
5. **vscode-styled-components** (`styled-components.vscode-styled-components`) — Syntax highlighting e autocomplete dentro de templates CSS no React.
6. **SQLite Viewer** (`qwtel.sqlite-viewer`) — Visualização rápida das tabelas e registros do arquivo `acervo.db` direto no editor.
7. **Docker** (`ms-azuretools.vscode-docker`) — Gerenciamento visual de containers, imagens e arquivos Dockerfile.

---

## Como Executar em Modo de Desenvolvimento (Localmente)

Abra **dois terminais** separados (um para o backend e outro para o frontend):

### 1. Backend (FastAPI)

```bash
# Entre na pasta do backend
cd backend

# Crie o ambiente virtual
python -m venv venv

# Ative o ambiente virtual:
# No Windows (PowerShell):
.\venv\Scripts\activate
# No Linux/macOS:
source venv/bin/activate

# Instale as dependências
pip install -r requirements.txt

# Inicie o servidor em modo de desenvolvimento (com hot-reload)
python -m uvicorn app.main:app --reload
```

- API disponível em: `http://localhost:8000`
- Documentação Swagger: `http://localhost:8000/docs`

### 2. Frontend (React + Vite)

```bash
# Entre na pasta do frontend
cd frontend

# Instale as dependências do Node
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

- Aplicação web disponível em: `http://localhost:5173`

---

## Como Executar em Modo de Produção (Com Docker)

Certifique-se de ter o **Docker** e o **Docker Compose** instalados e em execução na sua máquina.

Na raiz do projeto (`Trabalho_Final_PA/`), execute:

```bash
docker compose up --build -d
```

- O **Backend** será iniciado na porta `8000` com persistência automática do banco `acervo.db` e da pasta `uploads/` via volumes Docker.
- O **Frontend** será compilado (`npm run build`) e servido em alta performance através de um container **Nginx** na porta `5173`.

### Comandos Úteis do Docker

- **Acompanhar logs em tempo real:** `docker compose logs -f`
- **Parar os containers:** `docker compose down`
- **Reconstruir após alterações no código:** `docker compose up --build -d`
