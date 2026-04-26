<div align="center">

# ✨ Julia Granger ✨

### *Um presente feito com amor para a minha irmã* 💜

![Status](https://img.shields.io/badge/status-com%20amor-c9a84c?style=for-the-badge)
![Firebase](https://img.shields.io/badge/Firebase-Firestore%20%2B%20Auth-orange?style=for-the-badge&logo=firebase)
![HTML](https://img.shields.io/badge/HTML%20%2B%20CSS%20%2B%20JS-arquivo%20único-7b3fa0?style=for-the-badge&logo=html5)

</div>

---

> 💌 **Este projeto é um presente especial para a Julia** — minha irmã incrível que ama Harry Potter, Percy Jackson, Stranger Things, Descendentes, piano, material escolar e o Justin Bieber. Fiz cada detalhe pensando em você. Espero que goste! ⚡🏹🎹🎤

---

## 🪄 O que é este projeto?

Uma **landing page pessoal + aplicativo completo** feita especialmente para a Julia Granger. O site tem visual lilás, branco e dourado, e reúne tudo que ela ama em um só lugar — com funcionalidades reais de organização do dia a dia.

---

## ✦ Funcionalidades

### 🏠 Página Inicial
- Apresentação com animações e cartões interativos de todos os interesses da Julia
- Citações de Harry Potter e Percy Jackson
- Visual encantado nas cores lilás, branco e dourado

### 📋 Gestão de Tarefas
- Criar, editar e excluir tarefas
- **Tipos de repetição:** uso único, diária ou semanal
- **Prioridade:** Alta 🔴, Média 🟡 ou Baixa 🟢
- **Categorias** personalizadas (Escola, Piano, Pessoal...)
- **Status automático:** pendente, concluída ou vencida
- Filtros por status
- Contadores em tempo real

### 📖 Diário Pessoal
- Entrada por dia — navegue para qualquer data
- Emoji de humor do dia
- Texto livre para pensamentos, sonhos e aventuras
- **3 músicas favoritas do dia** 🎵
- Histórico lateral com entradas recentes
- Tudo salvo na nuvem

### 📊 Dashboard
- Gráfico de barras com tarefas concluídas na semana (Seg → Dom)
- Totais de tarefas concluídas, pendentes e vencidas
- Semana sempre calculada corretamente (início segunda-feira)

### 🔐 Autenticação
- Login e cadastro com **e-mail e senha**
- Alteração de senha segura (com reautenticação)
- Todos os dados protegidos por usuário

---

## 🗂️ Estrutura de arquivos

```
📁 julia-granger/
├── julia-granger.html   # Aplicação completa (HTML + CSS + JS em um arquivo)
├── firebase-config.js   # Referência das credenciais Firebase (não versionar com dados reais!)
└── README.md            # Este arquivo
```

---

## 🚀 Como usar

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/julia-granger.git
cd julia-granger
```

### 2. Configure o Firebase

1. Acesse [console.firebase.google.com](https://console.firebase.google.com)
2. Crie um novo projeto
3. Em **Authentication** → Provedores de login → ative **E-mail/senha**
4. Em **Firestore Database** → Criar banco de dados (modo teste para começar)
5. Em **Configurações do projeto** → **Seus apps** → adicione um app Web e copie as credenciais
6. Abra `julia-granger.html` e substitua o bloco `firebaseConfig` com suas credenciais:

```js
const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "SEU_PROJETO.firebaseapp.com",
  projectId: "SEU_PROJETO",
  storageBucket: "SEU_PROJETO.appspot.com",
  messagingSenderId: "SEU_ID",
  appId: "SEU_APP_ID"
};
```

### 3. Abra no navegador

Basta abrir o arquivo `julia-granger.html` direto no navegador — ou hospedar no **GitHub Pages**, **Netlify** ou **Vercel** para acessar de qualquer lugar. 🌐

---

## 🔒 Regras recomendadas para o Firestore

Para garantir que cada usuária só acesse seus próprios dados, configure as regras de segurança no Firestore:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /tasks/{doc} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.uid;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.uid;
    }
    match /diary/{doc} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.uid;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.uid;
    }
  }
}
```

---

## 🛠️ Tecnologias utilizadas

| Tecnologia | Uso |
|---|---|
| HTML5 + CSS3 + JavaScript | Estrutura, estilo e lógica — tudo em um único arquivo |
| [Firebase Auth](https://firebase.google.com/docs/auth) | Autenticação com e-mail e senha |
| [Cloud Firestore](https://firebase.google.com/docs/firestore) | Banco de dados em tempo real na nuvem |
| [Chart.js](https://www.chartjs.org/) | Gráfico de tarefas semanais |
| [Google Fonts](https://fonts.google.com/) | Playfair Display, Cormorant Garamond, Dancing Script |

---

## 🎨 Paleta de cores

| Nome | Hex | Uso |
|---|---|---|
| Lilás profundo | `#7B3FA0` | Títulos, botões principais |
| Lilás médio | `#B07CC6` | Bordas, destaques |
| Lilás claro | `#E4C9F0` | Fundos de cards |
| Dourado | `#C9A84C` | Acentos, botões especiais |
| Dourado claro | `#F5D78E` | Textos em fundo escuro |
| Branco | `#FFFFFF` | Fundo principal |

---

## 💌 Uma mensagem

Este site foi feito com muito carinho, linha por linha, pensando em tudo que você ama. Que ele te ajude a se organizar, guardar suas memórias e se sentir especial — porque você é. 🪄

**Te amo, Julia.** ⚡💜

---

<div align="center">

Feito com 💜 por um irmão que te ama muito

*"É nossa escolha, muito mais do que nossas habilidades, que mostra quem realmente somos."*
— Albus Dumbledore

</div>
