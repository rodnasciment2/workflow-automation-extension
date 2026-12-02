# Workflow Automation Extension

Projeto demonstrativo independente de automação de atendimento com JavaScript e Chrome Manifest V3. Inspirado em uma necessidade operacional real, não é uma integração oficial nem contém acesso a sistemas corporativos. Todos os dados e mensagens são fictícios.

## Executar localmente

1. Instale Python 3 e Chrome.
2. Na raiz deste projeto, execute `python -m http.server 8000 --bind 127.0.0.1` (Windows: `py -m http.server 8000 --bind 127.0.0.1`).
3. Abra `chrome://extensions`, habilite o modo desenvolvedor e escolha **Carregar sem compactação**. Selecione a pasta raiz do projeto.
4. Abra `http://localhost:8000/demo/atendimento.html`. Selecione uma categoria e clique em Preparar registro.
5. Abra Registros e clique em Preencher automaticamente. Revise os campos; não há envio a sistemas reais.
6. Use Limpar demonstração para remover o atendimento armazenado.

## Arquitetura

Atendimento simulado → content script (DOM / Regex / templates) → runtime messaging → service worker / Chrome Storage → content script → formulário simulado (eventos input/change).

O ranking utiliza dados sintéticos, cache local e atualização por Chrome Alarms a cada 48 horas, com atualização manual. Não consulta uma API corporativa. A quarta posição é apenas ilustrativa. Os dias de folga são exemplos recorrentes mensais.

## Testes

Com Node.js 18 ou superior: `node --test tests/*.test.js`. Testes unitários cobrem extração, validação, templates, ranking e calendário. A validação ponta a ponta no Chrome deve ser feita manualmente seguindo as etapas acima.

## Privacy and scope (English)

Independent local demonstration of browser workflow automation. Synthetic data only; no production endpoints, credentials, real customer records or official company integrations. The extension uses DOM extraction, runtime messaging, local storage, scheduled mock ranking refresh and form autofill. Run the local server and load the unpacked extension as described above. The demo contains three generic workflows, not the full production feature set.

Publicação sujeita à autorização aplicável. Não inclua arquivos ou histórico do projeto corporativo neste repositório.

## Versão 1.1.0 — Escala e alertas

Escala fictícia inicial: 3, 5, 9 e 15. Edite os dias recorrentes mensais no painel e salve; a atualização de ranking preserva a escala. O aviso de amanhã aparece imediatamente, e a animação é exibida após 10 minutos com a página de atendimento aberta (uma vez por dia por carregamento da página). O botão Testar alerta de amanhã permite visualizar a animação sem alterar a escala. A notificação respeita a preferência de movimento reduzido.
