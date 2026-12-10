# GG Barbearia — protótipo de interface

Projeto de interface web para uma barbearia, construído com React, TypeScript, Vite e Tailwind CSS. O repositório contém uma página com seções de apresentação, serviços, visagismo, galeria, localização, depoimentos e um fluxo de agendamento em modal.

## Funcionalidades identificadas no código

- Navegação principal e seção de apresentação.
- Lista de serviços com seleção de serviço para o agendamento.
- Seção de visagismo e galeria.
- Informações de localização.
- Modal de agendamento e chamada fixa para dispositivos móveis.
- Dados de apresentação centralizados em `src/data/barberData.ts`.

## Executar localmente

Requisitos: Node.js e npm.

```bash
npm install
npm run dev
```

O Vite inicia o ambiente de desenvolvimento na porta 3000. Para gerar os arquivos estáticos:

```bash
npm run build
npm run preview
```

O script `lint` está definido como `tsc --noEmit`; a validação depende da configuração TypeScript do projeto.

## Tecnologias

- React
- TypeScript
- Vite
- Tailwind CSS

Consulte `package.json` para a lista completa de dependências. Algumas dependências do template podem não ser utilizadas diretamente pela interface; revise os imports antes de removê-las.

## Dados de demonstração e publicação

O arquivo `src/data/barberData.ts` contém dados estáticos de endereço, telefone/WhatsApp, preços e depoimentos. Antes de publicar ou usar este projeto com uma empresa real, confirme que cada dado é fictício ou que existe autorização para divulgá-lo. Depoimentos não devem ser apresentados como avaliações reais sem consentimento e comprovação.

## Testes e limitações

- Não há suíte de testes automatizados configurada no momento.
- Não há lockfile de dependências no repositório; instalações futuras podem resolver versões diferentes dentro das faixas declaradas.
- Verifique manualmente o fluxo de agendamento em celular e desktop, validação dos campos, links de contato e estados de erro antes de considerar a interface pronta para uso.

## Participação e autoria

Ao apresentar este projeto, descreva somente as partes que você implementou ou revisou e consegue explicar. A existência de componentes no repositório não comprova, por si só, autoria individual de cada parte.
