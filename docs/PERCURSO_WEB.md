# Percurso Web

Na web local e no app Android, abra **Personalizado → Percurso Web**. A aula avulsa **Tailwind na prática** e as matérias **Engenharia de Software 26.2** também ficam em **Personalizado**. O endereço direto do percurso é `/percurso/api-react-tailwind`.

Para abrir a web no computador, siga as [instruções do projeto](../README.md#executar-localmente). Para instalar ou atualizar o app, use o [manual Android](frente-2-instalacao-android.md).

## Etapas

| Etapa | Rota | O que você pratica |
| --- | --- | --- |
| Node.js e Express | `/percurso/api-react-tailwind/node-e-express` | Criar e testar rotas de uma API. |
| Requisições no React | `/percurso/api-react-tailwind/requisicoes-react` | Fazer requisições e tratar os estados de carregamento, erro e sucesso. |
| Integração entre front e API | `/percurso/api-react-tailwind/integracao-front-api` | Conferir o contrato, enviar dados e diagnosticar falhas na integração. |
| Tailwind na prática | `/percurso/api-react-tailwind/tailwind-na-pratica` | Montar um painel responsivo, praticar classes utilitárias e conferir o foco por teclado. |
| Missão final | `/percurso/api-react-tailwind/missao-final` | Entregar a API e a interface e demonstrar que os critérios foram atendidos. |

As etapas com aula de origem reutilizam suas seções e a narração. A aula completa de Tailwind abre em `/aula/tailwind-na-pratica`.

## Missão final

Implemente e teste `GET /heroes` e `POST /heroes` e conecte o frontend React com Tailwind. Confira o cadastro, os estados de erro, o layout a 360 px e o foco por teclado. A missão traz os critérios de aceite e a lista de conferência dos dois repositórios. O diagnóstico guiado pode ser consultado no celular, e os servidores de prática são opcionais e executados no computador.

A definição das etapas, as seções selecionadas e os critérios da missão ficam em [apiReactTailwind.ts](../src/percurso/apiReactTailwind.ts).
