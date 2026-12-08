# Fogo e poluição atmosférica. Obtenção de estatística zonal.

## Dependências

Este projeto utiliza Python e certas bibliotecas, como Flask, para rodar um servidor web.

É necessário ter Python instalado e no PATH com o nome de py, python ou python3 com o módulo pip instalado. Além disso, caso utilize em uma VEnv Python, é necessário ter o módulo para gerenciar VEnvs instalado.

## Como iniciar o servidor (Windows)

1. Criar a VEnv `python -m venv ./.venv/` (se seu Python estiver instalado por outro nome, mude)

2. Entrar na VEnv `./.venv/Scripts/activate`

3. Instalar dependências `pip install -r requirements.txt`

4. Rodar o servidor `flask --app main run`

Após instalado, só são necessários os passos 2 e 4.

O script `server_venv.ps1` na raíz pode auxiliar.

Use `deactivate` para sair da VEnv.

## Como iniciar o servidor (Linux)

1. Criar a VEnv `python -m venv ./.venv/` (se seu Python estiver instalado por outro nome, mude)

2. Entrar na VEnv `source ./.venv/bin/activate`

3. Instalar dependências `pip install -r requirements.txt`

4. Rodar o servidor `flask --app main run`

Após instalado, só são necessários os passos 2 e 4.

O script `server_venv.bash` na raíz pode auxiliar.

Use `deactivate` para sair da VEnv.
