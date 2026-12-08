import flask
from flask import render_template, url_for
import pandas as pd

app = flask.Flask(__name__, static_url_path="/static")

# url_for("static", filename="scripts/main.js")
# url_for("static", filename="styles/main.css")

focos = pd.read_csv("data/focos_mensal_para_202611.csv", encoding="utf-8")
pm25 = pd.read_csv("data/sisam_municipio_forecast_diario_2026-11-01_2026-11-30.csv", encoding="utf-8")

@app.route("/")
def root():
    return render_template("index.html",)

@app.route("/focos/<id_cidade>",)
def foco_mensal(id_cidade="0"):
    idc = 0.0
    print(idc)
    try:
        idc = float(id_cidade)
    except:
        return "[]"
    print(idc)
    fcs = focos.where(focos["municipio_id"] == idc).dropna()
    return fcs[["lat","lon","data_hora_gmt","risco_fogo","frp"]].to_json(orient="records", index=False)

@app.route("/pm25/<id_cidade>")
def pm25c(id_cidade="0"):
    idc = 0.0
    try:
        idc = float(id_cidade)
    except:
        return "[]"
    pm25d = pm25.where(pm25["CD_MUN"] == idc).dropna()
    return pm25d[["data", "pm2_5_forecast_0"]].to_json(index=False, orient="records")