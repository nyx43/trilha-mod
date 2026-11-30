# Manutenção da narração das aulas

O Trilha Mod usa clipes estáticos em português nas vozes **Santa** e **Dora**. A aula oferece reprodução por trecho e **Ouvir esta seção** no modo de navegação por seção. O player solicita o manifesto da aula sob demanda e usa os tempos das palavras para acompanhar o texto. No Android, o áudio vem no APK completo ou em um pacote local da mesma versão. [Manual Android](frente-2-instalacao-android.md)

## Regenerar após editar conteúdo

Na raiz do projeto, com o ambiente local do Kokoro configurado:

```sh
# Gerar ou atualizar uma aula pelo seu ID
npm run narration:batch -- --lesson integracao-front-e-api

# Atualizar aulas registradas com clipes ausentes ou desatualizados
npm run narration:batch -- --stale

# Gerar aulas que ainda não estão no catálogo de narração
npm run narration:batch -- --remaining

# Conferir o catálogo e os arquivos sem gerar clipes
npm run narration:check
```

O comando em lote extrai o texto narrável, reutiliza clipes válidos e atualiza o manifesto e os arquivos em `public/narration/<id-da-aula>/`. O índice usado pelo app fica em [catalog.json](../src/narration/catalog.json). Os MP3 e os tempos por palavra acompanham a revisão do texto. Confira o relatório ao remover ou alterar seções, exemplos, atividades e gabaritos.

O padrão usa o Python em `.cache/narration/kokoro/venv/bin/python3`. Em outra instalação, configure `KOKORO_PYTHON` para um ambiente com `kokoro-onnx`, `numpy` e `soundfile` e `KOKORO_MODEL_DIR` para a pasta de `kokoro-v1.0.onnx` e `voices-v1.0.bin`. Tenha `ffmpeg` e `ffprobe` disponíveis. [Gerador](../scripts/narration/generate_narration.py) · [Processamento em lote](../scripts/narration/build_catalog.py)

## Conferir o resultado

- Ouça uma amostra dos clipes alterados nas duas vozes. Confira termos técnicos, marcação de palavras e a leitura das atividades quando as respostas estiverem visíveis.
- Em uma aula alterada, teste os controles de seção, a pausa e a retomada. Se a aula fizer parte do Percurso Web, confira a reprodução das seções usadas nele.
- Para distribuir o conteúdo atualizado na web e no Android, use a [entrega conjunta](frente-2-instalacao-android.md#3-atualização-conjunta-web-local--android).

As medições e decisões da primeira integração permanecem no [relatório do piloto](RELATORIO_PILOTO_NARRACAO.md).
