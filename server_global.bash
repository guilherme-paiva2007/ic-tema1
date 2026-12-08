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

$PYTHON -m pip install -r requirements.txt --break-system-packages

$PYTHON -m flask --app main run