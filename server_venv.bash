#!/bin/bash

if which python3; then
    PYTHON="python3"
elif which py; then
    PYTHON="py"
elif which python; then
    PYTHON="python"
else
    # PYTHON="_"
    exit 1
fi

if [ ! -d "./.venv/" ]; then
    $PYTHON -m venv ./.venv/
    source ./.venv/bin/activate
    pip install -r requirements.txt
else
    source ./.venv/bin/activate
fi

flask --app main --debug run