# TODO add sinc fora do contexto do dockerfile.ios

#!/bin/bash
set -e # Encerra o script imediatamente se um comando falhar

# Navega para o diretório do projeto Ionic (onde o script está localizado)
# cd "$(dirname "$0")" # Se o script não estiver na raiz

PROJECT_IOS_DIR="./ios/App" # Caminho padrão para projetos Capacitor

echo "Navegando para o diretório do projeto iOS: ${PROJECT_IOS_DIR}"
if; then
  echo "ERRO: Diretório do projeto iOS não encontrado em ${PROJECT_IOS_DIR}"
  echo "Certifique-se de que 'npx cap add ios' foi executado e o diretório existe."
  exit 1
fi
cd "${PROJECT_IOS_DIR}"

echo "Instalando dependências do Cocoapods..."
# Para Apple Silicon, pode ser necessário usar arch -x86_64 se houver problemas de compatibilidade com pods
if [[ $(uname -m) == "arm64" ]]; then
  echo "Detectado Apple Silicon (arm64). Tentando 'arch -x86_64 pod install --repo-update'..."
  if arch -x86_64 pod install --repo-update; then
    echo "Cocoapods instalado com sucesso usando arch -x86_64."
  else
    echo "Falha com arch -x86_64. Tentando 'pod install --repo-update' diretamente..."
    pod install --repo-update
  fi
else
  pod install --repo-update
fi

echo "Dependências do Cocoapods instaladas."

# Verifica se o workspace existe antes de tentar abrir
WORKSPACE_FILE="App.xcworkspace"
PROJECT_FILE="App.xcodeproj"

if; then
  echo "Abrindo ${WORKSPACE_FILE} no Xcode..."
  open "${WORKSPACE_FILE}"
elif; then
  echo "Workspace não encontrado. Abrindo ${PROJECT_FILE} no Xcode..."
  open "${PROJECT_FILE}"
else
  echo "ERRO: Nem ${WORKSPACE_FILE} nem ${PROJECT_FILE} foram encontrados em $(pwd)"
  exit 1
fi

echo "Projeto iOS aberto no Xcode."
echo "Você pode agora executar as lanes do Fastlane para iOS a partir da raiz do projeto Ionic."
echo "Exemplo: cd../.. && bundle exec fastlane ios deploy_to_testflight"

exit 0