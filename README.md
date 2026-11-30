<div align="center">

# 📚 Expertanos

### Sistema de Organização e Acompanhamento de Estudos

Projeto Integrador da disciplina de **Gerência de Configuração de Software**, que aplica práticas de identificação, controle e versionamento durante a adaptação e evolução do sistema Expertanos.

![Node.js](https://img.shields.io/badge/Node.js-22.13%2B-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-nativo-003B57?logo=sqlite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

</div>

---

## 🎯 Sobre o projeto

O **Expertanos** é uma aplicação web voltada à organização e ao acompanhamento da rotina de estudos. Reúne ferramentas de planejamento, produtividade e gamificação para estudantes.

O projeto parte de uma aplicação existente (protótipo web) e a adapta conforme o [Plano de Projeto](docs/Antigos/Plano_de_Projeto.pdf) e a [Especificação de Requisitos](docs/Antigos/Especifica%C3%A7%C3%B5es%20de%20Requisitos.pdf), controlando seus artefatos com práticas de Gerência de Configuração.

## 📍 Estado atual (29/11/2026)

| Componente | Situação | Local |
|---|---|---|
| Documentação de GCS (Plano, ERS, Inventário de ICs, Matrizes de Rastreabilidade, Status Accounting) | Documentos presentes; versões e status em revisão | `docs/` |
| Frontend (HTML, CSS e JavaScript) | Funcionando; dados agora salvos no servidor, com nova tentativa automática se o servidor cair | `frontend/` |
| Backend (Node.js + Express) e banco de dados (SQLite nativo do Node) | ✅ **Implementado**: API para ler e salvar o estado da aplicação | `back-end/` |
| Contas de usuário, migrações, contrato de API (Postman), testes automatizados, CI | Previstos no Plano de Projeto; ainda não presentes | — |
| Baselines, PCM, auditorias FCA/PCA, relatório final | Previstos no Plano de Projeto; sem evidências no repositório até esta data | — |

---

## 🚀 Rodando pela primeira vez

### 1. Instale o Node.js

Baixe e instale o **Node.js 22.13 ou mais novo** (recomendado: **LTS 24**) em [nodejs.org](https://nodejs.org). Para conferir:

```powershell
node -v
```

> ✅ Não precisa instalar Visual Studio, Python nem compilar nada: o banco usa o SQLite que já vem dentro do Node.

### 2. Baixe o projeto

Use uma pasta **fora do OneDrive** (por exemplo `C:\projetos`):

```powershell
mkdir C:\projetos -Force
cd C:\projetos
git clone https://github.com/Andria-Stone/expertanos-gerencia-configuracao.git
cd expertanos-gerencia-configuracao
```

<details>
<summary>Não tem Git? Baixe pelo ZIP</summary>

1. Na página do repositório, clique em **Code → Download ZIP** e salve em `C:\projetos`.
2. Rode:

```powershell
cd C:\projetos
Expand-Archive -Force expertanos-gerencia-configuracao-main.zip . ; Remove-Item expertanos-gerencia-configuracao-main.zip
cd expertanos-gerencia-configuracao-main
```

</details>

### 3. Instale as dependências

Na **pasta raiz** do projeto (onde fica o `package.json`):

```powershell
npm install
```

### 4. Inicie o servidor

```powershell
npm start
```

Se tudo deu certo, vai aparecer:

```
Espartanos Study rodando em http://localhost:3000
```

### 5. Abra no navegador

👉 **http://localhost:3000**

O banco `back-end/estudos.db` é criado sozinho na primeira execução.

> ⚠️ Não abra o `index.html` direto nem use o Live Server: o site precisa do servidor para ler e salvar os dados.

---

## 🔁 Nas próximas vezes

```powershell
cd C:\projetos\expertanos-gerencia-configuracao
npm start
```

- **Parar o servidor:** `Ctrl + C` no terminal.
- **Atualizar com a versão do GitHub:** `git pull` e depois `npm install`.

---

## 📁 Organização do repositório

```
expertanos-gerencia-configuracao/
├── README.md                     este arquivo
├── package.json                  dependências e comando npm start
├── package-lock.json
├── back-end/
│   └── server.js                 servidor Express, API e banco SQLite
├── frontend/                     aplicação web do Expertanos
│   ├── README.md
│   ├── index.html
│   ├── script.js
│   ├── style.css
│   └── 1.mp3, 2.mp3, 3.mp3       músicas do player
└── docs/                         documentação e artefatos de GCS
    ├── Antigos/                  versões anteriores dos artefatos
    │   ├── Plano_de_Projeto.pdf
    │   ├── Especificações de Requisitos.pdf
    │   ├── Status_Accounting.pdf
    │   ├── Inventário_ICs.xlsx.xlsx
    │   ├── matriz_de_rastreabilidade_RF.xlsx
    │   └── matriz_de_rastreabilidade_RNF.xlsx
    ├── ControleIC/
    ├── DocumentoRequisitos/
    ├── MatrizRastreabilidade/
    │   ├── MatrizRast-RF.xlsx
    │   └── MatrizRast-RNF.xlsx
    ├── PlanoDeProjeto/
    ├── RegistroPCM/
    └── RelatórioStatus/
```

### 🔌 API

| Método | Rota | O que faz |
|---|---|---|
| `GET` | `/api/health` | Verifica se o servidor está no ar |
| `GET` | `/api/state` | Retorna os dados salvos |
| `PUT` | `/api/state` | Salva os dados enviados pelo frontend |

---

## ✨ Funcionalidades

| | Funcionalidade | Situação |
|---|---|---|
| ⏱️ | **Pomodoro** com pausa automática ao sair da aba | ✅ |
| ✅ | **Tarefas** (criar, concluir, excluir) | ✅ |
| 🃏 | **Flashcards** (criar, revisar, excluir) | ✅ |
| ⭐ | **XP e níveis** | ✅ |
| 🔥 | **Sequência de dias (streak)** | ✅ |
| 🎯 | **Meta diária** (fixa) | ✅ |
| 📊 | **Resumo semanal** por matéria | ✅ |
| 🎵 | **Player** de músicas | ✅ |
| 💾 | **Dados salvos em banco** (SQLite) | ✅ |
| 🏆 | **Ranking** | ⚠️ usuários simulados |
| 👤 | Cadastro, login, edição de tarefas e flashcards, gerenciamento de metas, histórico detalhado | 🔜 previsto nos requisitos |

> Esta versão guarda **um único perfil** no servidor. Para vários usuários e ranking real, será necessário adicionar cadastro, login e dados separados por usuário.

---

## 🛠️ Problemas comuns

<details>
<summary><b>"Não foi possível conectar ao servidor"</b></summary>

O site foi aberto sem o servidor. Rode `npm start` na pasta raiz e acesse **http://localhost:3000**.
</details>

<details>
<summary><b>Erro <code>node:sqlite</code> / versão do Node</b></summary>

Seu Node é antigo. Instale o **Node 22.13 ou mais novo** e rode `npm install` de novo.
</details>

<details>
<summary><b>Erro <code>EBUSY: resource busy or locked</code></b></summary>

A pasta está dentro do OneDrive. Mova o projeto para fora dele (ex.: `C:\projetos`) e reinstale:

```powershell
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
npm install
```
</details>

<details>
<summary><b>Aviso amarelo <code>ExperimentalWarning: SQLite is an experimental feature</code></b></summary>

É normal, pode ignorar. O servidor funciona do mesmo jeito.
</details>

<details>
<summary><b>Porta 3000 já está em uso</b></summary>

```powershell
$env:PORT=3001; npm start
```

E acesse **http://localhost:3001**.
</details>

<details>
<summary><b>Quero zerar todos os dados</b></summary>

Pare o servidor (`Ctrl + C`) e rode:

```powershell
Remove-Item -Force back-end\estudos.db* -ErrorAction SilentlyContinue
npm start
```
</details>

---

## ⚙️ Gerência de Configuração

Práticas previstas no Plano de Projeto: identificação e inventário de Itens de Configuração (ICs); controle de versões; Matriz de Rastreabilidade; Status Accounting; Processo de Controle de Mudanças (PCM/RFC); baselines (BL-REQ-S1, BL-IMPL-S2, BL-REL-S3); auditorias FCA e PCA.

## 🛠️ Tecnologias e ferramentas

- **Frontend:** HTML5, CSS e JavaScript.
- **Backend:** Node.js 22.13+ e Express 4.
- **Banco de dados:** SQLite nativo do Node (`node:sqlite`), arquivo `back-end/estudos.db`, fora do Git.
- **Ferramentas:** Git e GitHub; Google Docs.
- **Previstas no Plano de Projeto:** contrato de API com coleção Postman, testes automatizados e integração contínua.

## 📝 Observações

- Os arquivos de áudio do player (`1.mp3`, `2.mp3`, `3.mp3`): origem e licença a confirmar.
- As fontes (Google Fonts) são carregadas da internet.

## 🎓 Contexto acadêmico

- **Instituição:** Centro Universitário Fametro
- **Curso:** Bacharelado em Engenharia de Software
- **Disciplina:** Gerência de Configuração de Software
- **Projeto:** Expertanos - Sistema de Organização e Acompanhamento de Estudos
- **Equipe:** Ândria Pereira, Adrianne Veiga, Gabriel Ramos, Giovanna Martins, Sebastião Lopes
- **Ano:** 2026
