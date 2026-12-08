import pandas as pd

focos = pd.read_csv("data/focos_mensal_br_202611.csv")

filtrado = focos.where(focos["estado"] == "PARÁ").dropna()

filtrado.to_csv("data/focos_mensal_para_202611.csv", index=False)