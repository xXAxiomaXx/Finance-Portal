# Português

# 🏦 Portal Financeiro Enterprise (Micro-frontends)

> Um dashboard financeiro modular construído com arquitetura de Micro-frontends (Module Federation), Monorepo Nx e Backend Python.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Nx](https://img.shields.io/badge/Nx-143055?style=for-the-badge&logo=nx&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## 🏗 Arquitetura

O projeto resolve o problema de escalabilidade de aplicações front-end monolíticas dividindo o sistema em domínios de negócio autônomos.

* **Shell (Host):** Responsável pela autenticação, layout base e orquestração dos módulos.
* **Investimentos (Remote):** MFE focado em visualização de ativos e gráficos de rentabilidade.
* **Extrato (Remote):** MFE focado em listagem de transações e fluxo de caixa.
* **API (Backend):** Serviço em Python (FastAPI) que serve dados financeiros e realiza autenticação.

A comunicação entre os MFEs é feita via **Webpack Module Federation**, permitindo o carregamento sob demanda (Lazy Loading) apenas após o login.

## 🚀 Tecnologias

* **Monorepo:** Nx (Gerenciamento de workspace)
* **Front-end:** React 18, TypeScript, Tailwind CSS
* **Visualização:** Recharts (Gráficos), Lucide React (Ícones)
* **Back-end:** Python 3.10+, FastAPI, Uvicorn
* **Build System:** Rspack/Webpack

## 📦 Como Rodar o Projeto

### Pré-requisitos
* Node.js (v18+)
* Python (v3.10+)

### 1. Clonar e Instalar Dependências (Front-end)
```bash
git clone <seu-repo-url>
cd finance-portal
npm install
```

### 2. Configurar e Rodar o Back-end
```bash
cd apps/api
# Criar ambiente virtual (opcional, mas recomendado)
python -m venv .venv
source .venv/bin/activate  # No Windows: .\.venv\Scripts\activate

# Instalar dependências
pip install fastapi uvicorn

# Rodar o servidor (Porta 8000)
uvicorn main:app --reload
```

### 3. Rodar o Ecossistema Front-end
```bash
# Sobe o Shell e todos os Remotes em paralelo
npx nx run-many -t serve --parallel=3
```

### Acesse o Shell em:
 ```bash 
 http://localhost:4200
 ```

### 🔑 Credenciais de Acesso 
#### O sistema possui uma autenticação simulada (Gatekeeper).
```bash 
Usuário: admin

Senha: 123456
```
## 🎨 Destaques do Desenvolvimento
* **Isolamento de Estado:** Cada micro-frontend gerencia seus próprios dados.

* **Lazy Loading:** Os bundles de "Investimentos" e "Extrato" só são baixados pelo navegador se o usuário estiver autenticado e navegar para a rota.

* **Shared UI:** Uso de Tailwind para garantir consistência visual entre aplicações distintas.


# English

# 🏦 Enterprise Financial Portal (Micro-frontends)

> A modular financial dashboard built with Micro-frontends architecture (Module Federation), Nx Monorepo, and Python Backend.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Nx](https://img.shields.io/badge/Nx-143055?style=for-the-badge&logo=nx&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## 🏗 Architecture

The project solves the scalability problem of monolithic front-end applications by dividing the system into autonomous business domains.

- **Shell (Host):** Responsible for authentication, base layout, and module orchestration.
- **Investments (Remote):** MFE focused on asset visualization and profitability charts.
- **Statement (Remote):** MFE focused on transaction listing and cash flow.
- **API (Backend):** Python service (FastAPI) that serves financial data and handles authentication.

Communication between MFEs is done via **Webpack Module Federation**, enabling on-demand loading (Lazy Loading) only after login.

## 🚀 Technologies

- **Monorepo:** Nx (Workspace Management)
- **Front-end:** React 18, TypeScript, Tailwind CSS
- **Visualization:** Recharts (Charts), Lucide React (Icons)
- **Back-end:** Python 3.10+, FastAPI, Uvicorn
- **Build System:** Rspack/Webpack

## 📦 How to Run the Project

### Prerequisites

- Node.js (v18+)
- Python (v3.10+)

### 1. Clone and Install Dependencies (Front-end)

```bash
git clone <your-repo-url>
cd finance-portal
npm install
```

### 2. Configure and Run the Back-end

```bash
cd apps/api
# Create virtual environment (optional, but recommended)
python -m venv .venv
source .venv/bin/activate  # On Windows: .\.venv\Scripts\activate

# Install dependencies
pip install fastapi uvicorn

# Run the server (Port 8000)
uvicorn main:app --reload
```

### 3. Run the Front-end Ecosystem

```bash
# Starts the Shell and all Remotes in parallel
npx nx run-many -t serve --parallel=3
```

### Access the Shell at:

```bash
http://localhost:4200
```

### 🔑 Access Credentials

#### The system has a simulated authentication (Gatekeeper).

```bash
User: admin

Password: 123456
```

## 🎨 Development Highlights

- **State Isolation:** Each micro-frontend manages its own data.

- **Lazy Loading:** The "Investments" and "Statement" bundles are only downloaded by the browser if the user is authenticated and navigates to the route.

- **Shared UI:** Use of Tailwind to ensure visual consistency across different applications.
