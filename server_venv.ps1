$PYTHON="python"

if (-Not (Test-Path -Path "./.venv/")) {
    Invoke-Expression "$PYTHON -m venv ./.venv/"
    ./.venv/Scripts/activate
    pip install -r .\requirements.txt
} else {
    ./.venv/Scripts/activate
}


flask --app main run