# RickDex Simples (versão 1)

App em React Native + Expo que consome a Rick and Morty API (https://rickandmortyapi.com) e mostra os personagens em uma lista.

## Como rodar
```bash
npm install
npx expo install --fix
npx expo start
```
Escaneie o QR code com o app Expo Go.

## O que o app faz
- Busca os personagens na API com `fetch`
- Mostra carregando, erro (com botão de tentar de novo) e a lista
- Tudo em um único arquivo: `App.js`
