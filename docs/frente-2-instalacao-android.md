# Guia curto — Instalação, Atualização e Backup do Trilha Mod (Android)

## 1. Artefatos gerados localmente

- **APK assinado** (na entrega padrão, com duas vozes embutidas) `trilhainfo/releases/current/trilha-mod-<versão>.apk`
- **Manifesto de integridade da entrega** `trilhainfo/releases/current/release-manifest.json` (contém `contentVersion`, `versionCode`, SHA-256 do APK e permissões)
- **Assinatura do APK.** O Gradle lê `~/.config/trilha-mod-android/signing.properties` ou o arquivo indicado por `TRILHA_SIGNING_PROPS`. Guarde o arquivo e a chave que ele indica fora do repositório. Atualizações por cima da instalação precisam da mesma chave e do mesmo identificador do app.

## 2. Primeira instalação no Android

1. Copie o arquivo `trilha-mod-*.apk` de `trilhainfo/releases/current/` para o celular (cabo USB ou transferência local).
2. No celular, toque no `.apk` pelo gerenciador de arquivos e autorize **Instalar apps desconhecidos** para o gerenciador (apenas uma vez).
3. Conclua a instalação.
4. **Teste em modo avião:** ative o modo avião antes da primeira abertura, abra o **Trilha Mod**, acesse uma aula, execute um exercício (SQL, Python ou Playground), toque **Ouvir apresentação** e volte usando o botão **Voltar** do Android.

## 3. Atualização conjunta (Web local + Android)

Sempre que concluir edições nas matérias ou no app, execute na raiz de `trilhainfo`:

```sh
npm run release:joint
```

O comando:
1. Congela a versão de conteúdo (`contentVersion`) e incrementa automaticamente o `versionCode`.
2. Gera a web em uma pasta de preparação e o bundle offline Android em `dist-android/`.
3. Valida paridade de catálogo/narração e ausência de chamadas remotas/tutor/telemetria no bundle Android.
4. Compila e assina o APK com a chave configurada. O identificador do aplicativo é `br.dev.trilhamod.offline`.
5. Após validar a web e o APK, promove a web para `dist/` e aponta `releases/current/` para a nova entrega. Consulte o manifesto para conferir a versão dos artefatos.

Para atualizar o celular, transfira o novo APK e instale **por cima da versão anterior** para manter o progresso salvo. Confira a versão de conteúdo no rodapé das duas interfaces (`Web · conteúdo ...` e `App offline · conteúdo ...`).

### Modo opcional com pacote de áudio externo

```sh
npm run release:joint -- --audio-mode=external
```

Isso gera um APK menor e o arquivo `trilha-audio-pack-<versão>.zip`. O importador confere a versão do pacote e o SHA-256 dos arquivos. No celular, abra **Meu espaço → Vozes e pacotes de áudio locais → Importar pacote de áudio (.zip)**.

## 4. Backup e transferência de progresso (PC ↔ Celular)

1. Abra **Meu espaço** (`/profile`) no computador ou no celular.
2. Em **Backup e restauração do progresso**, toque em **Exportar backup (.json)**. O arquivo inclui aulas concluídas, primeiras tentativas, revisão espaçada, notas, trilhas pessoais, rascunhos de sugestões e posição de leitura/áudio. O arquivo usa um hash SHA-256 para detectar corrupção.
3. No outro aparelho, abra **Meu espaço** e toque em **Restaurar backup (.json)**. Se o arquivo estiver inválido ou corrompido, a restauração é recusada e o histórico atual permanece intacto. Confira na origem e no destino os dados incluídos pela [lista de chaves do backup](../src/offline/backup.ts).

O progresso das etapas do Percurso Web entra no backup. As anotações do formulário de evidências da missão final ficam no dispositivo onde foram registradas.
