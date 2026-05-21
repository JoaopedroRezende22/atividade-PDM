# Gestao Financeira App

Aplicativo mobile em React Native com Expo para consumir a API `gestao-financeira-api`.

## Instalacao

```bash
npm install
```

## Configuracao da API

Por padrao o app usa:

```text
http://10.0.2.2:3333
```

Esse endereco funciona no Android Emulator para acessar o `localhost` da maquina.

Para trocar a URL:

```bash
EXPO_PUBLIC_API_URL=http://SEU_IP:3333 npm start
```

## Execucao

```bash
npm start
```

Android:

```bash
npm run android
```

Validar TypeScript:

```bash
npm run typecheck
```

## Funcionalidades

- Login com persistencia local via AsyncStorage
- Listagem, cadastro, edicao e exclusao de transacoes pela API
- Categorias customizadas
- Filtro por mes e ano
- Resumo com receitas, despesas e saldo
- Grafico de pizza por categoria de despesa
- Loading states, alerts e modais
