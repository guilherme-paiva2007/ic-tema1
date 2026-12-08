# Fogo e poluição atmosférica. Obtenção de estatística zonal.

## Dependências

Este projeto utiliza Python e certas bibliotecas, como Flask, para rodar um servidor web.

É necessário ter Python instalado e no PATH com o nome de py, python ou python3 com o módulo pip instalado. Além disso, caso utilize em uma VEnv Python, é necessário ter o módulo para gerenciar VEnvs instalado.

## Como iniciar o servidor

Para iniciar com VEnvs, existem os scripts com nome `server_venv` na raíz do projeto:

1. Abra a raíz do projeto em um terminal

2. Execute o script `server_venv` para Bash (`bash server_venv.bash`) ou PowerShell (`./server_venv.ps1`), de acordo com a plataforma atual

Também é possível iniciar o projeto com pacotes globais:

1. Instalar as dependências `pip install -r requirements.txt`

2. Rodar o projeto `python -m flask --app main run` (caso o nome de instalação de Python seja diferente, execute)

Ou execute o script de `server_global` para a plataforma atual.

