import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private API = 'http://localhost:8000';

  constructor(private http: HttpClient) {}

  fire(){
    console.log("plese")
  }

  testApi() {
    return this.http.get(`${this.API}/test`, { responseType: 'text' });
  }

  predictRain(data: any) {
    return this.http.post(`${this.API}/rain`, data);
  }

  // 📊 Forecast API (7 days)
  getForecast() {
    return this.http.get(`${this.API}/forecast`);
  }
}
