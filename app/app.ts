import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WeatherService } from '../service/weather-service'
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Chart } from 'chart.js/auto';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  protected readonly title = signal('Weather App');

  temp = 0;
  humidity = 0;
  pressure = 0;

  result = '';
  forecastData: number[] = [];
  chart: any;

  constructor(private weatherService: WeatherService) {}

  // 🌧️ Rain Prediction
  predictRain() {
    const data = {
      temp: this.temp,
      humidity: this.humidity,
      pressure: this.pressure
    };

    this.weatherService.predictRain(data).subscribe((res: any) => {
      this.result = res.rain ? 'Rain Expected 🌧️' : 'No Rain ☀️';
    });
  }

  // 📊 Load Forecast + Draw Chart
  loadForecast() {
    this.weatherService.getForecast().subscribe((res: any) => {
      this.forecastData = res.forecast;

      this.createChart();
    });
  }

  // 📈 Create Chart
  createChart() {

    // Destroy old chart if exists (important)
    if (this.chart) {
      this.chart.destroy();
    }

    this.chart = new Chart('forecastChart', {
      type: 'line',
      data: {
        labels: ['Day1','Day2','Day3','Day4','Day5','Day6','Day7'],
        datasets: [{
          label: 'Temperature Forecast (°C)',
          data: this.forecastData,
          borderWidth: 2,
          tension: 0.4
        }]
      },
      options: {
        responsive: true
      }
    });
  }
}