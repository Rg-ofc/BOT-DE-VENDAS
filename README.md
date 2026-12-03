# Bot de vendas para Discord

Bot de vendas com comandos slash, gerenciamento de produtos, estoque, cupons, saldo e integração de pagamentos via Mercado Pago.

## Requisitos

- Node.js 20 ou superior
- Uma aplicação e um bot criados no [Discord Developer Portal](https://discord.com/developers/applications)
- Uma conta do Mercado Pago para habilitar pagamentos

## Instalação

1. Clone o repositório e entre na pasta:

   ```powershell
   git clone <URL-DO-REPOSITORIO>
   cd <PASTA-DO-REPOSITORIO>
   ```

2. Instale as dependências:

   ```powershell
   npm install
   ```

3. Crie o arquivo local de configuração e edite-o:

   ```powershell
   Copy-Item .env.example .env
   notepad .env
   ```

   Preencha `DISCORD_TOKEN` com o token do bot e `OWNER_ID` com seu ID de usuário do Discord. Para copiar seu ID, ative o Modo Desenvolvedor nas configurações do Discord e use **Copiar ID** no menu do seu perfil. Não compartilhe nem envie o arquivo `.env`.

4. No Discord Developer Portal, habilite os intents privilegiados necessários ao bot e convide-o ao servidor com os escopos `bot` e `applications.commands`. Conceda somente as permissões necessárias às funções que pretende usar.

5. Inicie o bot:

   ```powershell
   npm start
   ```

   Para interromper, use `Ctrl+C`.

## Configuração e uso

- Os comandos slash são carregados pelo bot ao iniciar. Use `/help` no servidor para consultar os comandos disponíveis.
- Configure o bot, os canais e as formas de pagamento pelo comando `/botconfig`.
- Configure a integração do Mercado Pago pelo painel do bot. O Access Token fica nos dados locais do bot e não deve ser compartilhado.
- Cadastre produtos, painéis, permissões e demais opções pelos comandos correspondentes, como `/criar`, `/config`, `/criarpainel` e `/config_painel`.
- O bot grava configurações e dados de uso localmente. Esses arquivos são ignorados pelo Git para evitar publicar informações do servidor.

## Segurança antes de publicar

- O token do Discord deve ficar somente no `.env` local ou no gerenciador de segredos do serviço de hospedagem.
- Se um token já foi compartilhado ou enviado ao GitHub, revogue-o e gere outro no Discord Developer Portal.
- Nunca publique `.env`, arquivos JSON de `database/` ou o banco `json.sqlite`.
- Os fluxos de pagamento usam um endereço de e-mail de exemplo para preencher o campo exigido pelo Mercado Pago. Antes de aceitar pagamentos reais, adapte-os para coletar e enviar os dados corretos do comprador e valide a integração em ambiente de teste.

## Hospedagem

Em serviços de hospedagem, configure `DISCORD_TOKEN` nas variáveis de ambiente do painel e use `npm start` como comando de inicialização. Não envie `.env` ou bancos locais para a hospedagem; faça backup dos dados separadamente e com acesso restrito.
