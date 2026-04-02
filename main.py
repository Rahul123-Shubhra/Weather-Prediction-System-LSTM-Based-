from fastapi import FastAPI
import numpy as np
import pandas as pd
from tensorflow.keras.models import load_model

app = FastAPI()

model = load_model("forecast_model.h5")
df = pd.read_csv("weather.csv")

@app.get("/")
def home():
    return {"msg": "FastAPI running ✅"}

@app.get("/forecast")
def forecast():
    temps = df['temp'].values
    last_10_days = temps[-10:]

    input_seq = last_10_days.reshape(1,10,1)

    forecast = []

    for _ in range(7):
        pred = model.predict(input_seq)
        value = float(pred[0][0])
        forecast.append(value)

        input_seq = np.append(input_seq[:,1:,:], [[[value]]], axis=1)

    return {"forecast": forecast}

@app.post("/rain")
def predict_rain(data: dict):
    features = np.array([[data['temp'], data['humidity'], data['pressure']]])
    prediction = rain_model.predict(features)
    return {"rain": int(prediction[0][0] > 0.5)}