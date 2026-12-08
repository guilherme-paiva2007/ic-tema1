$PYTHON=""
$PYTHON=Get-Command python -ErrorAction Ignore
if ($PYTHON.Equals("")) {
    $PYTHON=Get-Command py -ErrorAction Ignore
}
if ($PYTHON.Equals("")) {
    $PYTHON=Get-Command python3 -ErrorAction Ignore
}

if ($PYTHON.Equals("")) {
    Write-Output 'Python não encontrado pelos nomes: python, py ou python3'
    exit 1
}

$PYTHON=$PYTHON.Name
Write-Output $PYTHON
Invoke-Expression "$PYTHON main.py"

# pip install -r .\requirements.txt --break-system-packages