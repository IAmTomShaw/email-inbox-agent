#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Função para remover diretório recursivamente (cross-platform)
function removeDir(dirPath) {
  if (fs.existsSync(dirPath)) {
    fs.rmSync(dirPath, { recursive: true, force: true });
    console.log(`✓ Removido: ${dirPath}`);
  }
}

// Função para criar diretório recursivamente (cross-platform)
function createDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`✓ Criado: ${dirPath}`);
  }
}

// Função para copiar arquivo (cross-platform)
function copyFile(src, dest) {
  const destDir = path.dirname(dest);
  createDir(destDir);
  fs.copyFileSync(src, dest);
  console.log(`✓ Copiado: ${src} → ${dest}`);
}

// Função para executar comando
function runCommand(command, description) {
  console.log(`\n🔨 ${description}...`);
  try {
    execSync(command, { stdio: 'inherit' });
    console.log(`✓ ${description} concluído`);
  } catch (error) {
    console.error(`❌ Erro em ${description}:`, error.message);
    process.exit(1);
  }
}

console.log('🚀 Iniciando build da extensão...\n');

// 1. Limpar
console.log('🧹 Limpando...');
removeDir('extension');

// 2. Criar estrutura
console.log('\n📁 Criando estrutura...');
createDir('extension/dist');

// 3. Copiar arquivos
console.log('\n📋 Copiando arquivos...');
copyFile('manifest.json', 'extension/manifest.json');
copyFile('settings.html', 'extension/settings.html');
copyFile('settings.css', 'extension/settings.css');

// 4. Build TypeScript
runCommand(
  'npx esbuild content.ts --bundle --format=esm --outfile=extension/dist/content.js',
  'Build content.js'
);

runCommand(
  'npx esbuild settings.ts --bundle --format=esm --outfile=extension/dist/settings.js',
  'Build settings.js'
);

console.log('\n🎉 Build concluído com sucesso!');
console.log('📦 Extensão disponível em: ./extension/');
