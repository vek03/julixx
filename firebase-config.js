// ============================================================
// FIREBASE CONFIGURATION - Substitua pelas suas credenciais
// ============================================================
const firebaseConfig = {
  apiKey: "SUA_API_KEY_AQUI",
  authDomain: "SEU_AUTH_DOMAIN.firebaseapp.com",
  projectId: "SEU_PROJECT_ID",
  storageBucket: "SEU_STORAGE_BUCKET.appspot.com",
  messagingSenderId: "SEU_MESSAGING_SENDER_ID",
  appId: "SEU_APP_ID"
};

// Como usar:
// 1. Acesse https://console.firebase.google.com
// 2. Crie ou selecione seu projeto
// 3. Vá em Configurações do projeto > Seus apps > Configuração do SDK
// 4. Copie os valores e substitua acima
// 5. No Firestore, crie um banco de dados em modo de produção ou teste
// 6. Em Authentication, ative o provedor "E-mail/senha"
