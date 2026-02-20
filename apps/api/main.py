from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime, timedelta
import random

app = FastAPI(title="Finance Portal API")

# --- Configs CORS (Mantém igual) ---
origins = ["http://localhost:4200", "http://localhost:4201", "http://localhost:4202"]
app.add_middleware(
    CORSMiddleware, allow_origins=origins, allow_credentials=True, allow_methods=["*"], allow_headers=["*"],
)

# --- Gerador de Dados Fakes ---
def gerar_extrato():
    categorias = ["Alimentação", "Transporte", "Moradia", "Lazer", "Saúde", "Salário", "Freelance"]
    dados = []
    saldo_acumulado = 0
    
    # Gera 30 transações nos últimos 30 dias
    for i in range(30):
        data = datetime.now() - timedelta(days=i)
        tipo = "entrada" if random.random() > 0.7 else "saida"
        categoria = random.choice(categorias)
        
        if tipo == "entrada":
            valor = random.uniform(2000, 5000) if categoria == "Salário" else random.uniform(100, 1000)
            categoria = "Renda Extra" if categoria != "Salário" else "Salário"
        else:
            valor = random.uniform(50, 500) * -1
            
        dados.append({
            "id": i,
            "data": data.strftime("%Y-%m-%d"),
            "data_formatada": data.strftime("%d/%m"),
            "descricao": f"{categoria} - {random.choice(['Pagamento', 'Compra', 'Transferência'])}",
            "categoria": categoria,
            "valor": round(valor, 2),
            "tipo": tipo
        })
    return sorted(dados, key=lambda x: x['data'], reverse=True)

# Dados estáticos para performance simulada
def gerar_performance_investimentos():
    return [
        {"mes": "Jan", "valor": 10000}, {"mes": "Fev", "valor": 10500},
        {"mes": "Mar", "valor": 10300}, {"mes": "Abr", "valor": 11000},
        {"mes": "Mai", "valor": 11800}, {"mes": "Jun", "valor": 12500},
    ]

# --- Rotas ---

@app.get("/extrato")
def get_extrato():
    return gerar_extrato()

@app.get("/investimentos")
def get_investimentos():
    return {
        "resumo": {"total": 12500.00, "rendimento_mes": 700.00, "porcentagem": "+5.6%"},
        "alocacao": [
            {"name": "FIIs", "value": 400},
            {"name": "Ações", "value": 300},
            {"name": "Renda Fixa", "value": 300},
            {"name": "Cripto", "value": 100},
        ],
        "historico": gerar_performance_investimentos(),
        "ativos": [
            {"id": 1, "nome": "HGLG11", "tipo": "FII", "valor": 1500.00, "variacao": "+0.5%"},
            {"id": 2, "nome": "PETR4", "tipo": "Ação", "valor": 2300.00, "variacao": "-1.2%"},
            {"id": 3, "nome": "Tesouro IPCA+", "tipo": "Renda Fixa", "valor": 5000.00, "variacao": "+0.1%"},
            {"id": 4, "nome": "Bitcoin", "tipo": "Cripto", "valor": 1200.00, "variacao": "+5.0%"},
        ]
    }

@app.post("/login")
def login(data: dict):
    if data.get("username") == "admin" and data.get("password") == "123456":
        return {"token": "fake-jwt-token-123", "user": "Admin User"}
    return {"error": "Credenciais inválidas"}