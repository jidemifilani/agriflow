import {
  Cloud,
  CloudRain,
  Sun,
  CloudLightning,
  Droplets,
  Wind,
  Thermometer,
  Sprout,
  AlertTriangle,
  Gauge,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { weatherData } from "@/lib/data-extended";

export const metadata = {
  title: "Weather & Crop Advisory",
  description:
    "Real-time weather monitoring and crop advisory for informed farming decisions.",
};

const conditionIcon: Record<string, LucideIcon> = {
  Sunny: Sun,
  "Partly Cloudy": Cloud,
  Cloudy: Cloud,
  Rain: CloudRain,
  Thunderstorms: CloudLightning,
};

const advisories = [
  {
    crop: "Maize",
    advice: "Optimal conditions for pollination. Ensure adequate soil moisture during the next 10 days.",
    priority: "info" as const,
  },
  {
    crop: "Tomatoes",
    advice: "High humidity increases blight risk. Apply preventive fungicide and improve ventilation.",
    priority: "warning" as const,
  },
  {
    crop: "Rice",
    advice: "Expected rainfall is favorable for paddy fields. Maintain water levels at 5cm.",
    priority: "success" as const,
  },
  {
    crop: "Groundnuts",
    advice: "Soil moisture is ideal for pod development. Monitor for leaf spot disease.",
    priority: "info" as const,
  },
];

export default function WeatherPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Badge className="mb-3">Advisory</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
          Weather & Crop Advisory
        </h1>
        <p className="mt-2 text-fg-secondary">
          Data-driven insights for {weatherData.location} to guide your farming decisions.
        </p>
      </div>

      {/* Alerts */}
      {weatherData.alerts.length > 0 && (
        <div className="mb-8 flex flex-col gap-3">
          {weatherData.alerts.map((alert, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-[var(--radius-lg)] border border-warning/30 bg-warning/10 px-4 py-3"
            >
              <AlertTriangle className="h-5 w-5 shrink-0 text-warning" strokeWidth={1.75} />
              <p className="text-sm text-fg-secondary">{alert}</p>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Current */}
        <Card holo className="lg:col-span-1">
          <CardContent>
            <p className="text-sm text-muted">Current Conditions</p>
            <div className="mt-4 flex items-center gap-4">
              <Cloud className="h-16 w-16 text-accent" strokeWidth={1.25} />
              <div>
                <p className="text-4xl font-bold text-fg">{weatherData.temp}°C</p>
                <p className="text-sm text-muted">{weatherData.condition}</p>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Droplets className="h-4 w-4 text-info" strokeWidth={1.75} />
                <div>
                  <p className="text-xs text-muted">Humidity</p>
                  <p className="text-sm font-medium text-fg">{weatherData.humidity}%</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <CloudRain className="h-4 w-4 text-info" strokeWidth={1.75} />
                <div>
                  <p className="text-xs text-muted">Rainfall</p>
                  <p className="text-sm font-medium text-fg">{weatherData.rainfall}mm</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Sprout className="h-4 w-4 text-success" strokeWidth={1.75} />
                <div>
                  <p className="text-xs text-muted">Soil Moisture</p>
                  <p className="text-sm font-medium text-fg">{weatherData.soilMoisture}%</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Sun className="h-4 w-4 text-warning" strokeWidth={1.75} />
                <div>
                  <p className="text-xs text-muted">UV Index</p>
                  <p className="text-sm font-medium text-fg">{weatherData.uvIndex}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Forecast */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>7-Day Forecast</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {weatherData.forecast.map((day) => {
                const Icon = conditionIcon[day.condition] ?? Cloud;
                return (
                  <div
                    key={day.day}
                    className="flex flex-col items-center gap-2 rounded-[var(--radius-lg)] border border-border bg-surface-raised p-3 text-center"
                  >
                    <span className="text-xs font-medium text-muted">{day.day}</span>
                    <Icon className="h-7 w-7 text-accent" strokeWidth={1.5} />
                    <div>
                      <p className="text-sm font-bold text-fg">{day.high}°</p>
                      <p className="text-xs text-muted">{day.low}°</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Crop Advisory */}
      <div className="mt-6">
        <h2 className="text-xl font-bold text-fg">Crop-Specific Advisory</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {advisories.map((item) => (
            <Card key={item.crop}>
              <CardContent className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-accent/10">
                  <Sprout className="h-5 w-5 text-accent" strokeWidth={1.75} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-fg">{item.crop}</h3>
                    <Badge variant={item.priority} className="text-[10px]">
                      {item.priority === "warning" ? "Action Needed" : "Advisory"}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted leading-relaxed">
                    {item.advice}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Metrics */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4">
            <Thermometer className="h-8 w-8 text-danger" strokeWidth={1.5} />
            <div>
              <p className="text-xs text-muted">Growing Degree Days</p>
              <p className="text-xl font-bold text-fg">1,842 GDD</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4">
            <Wind className="h-8 w-8 text-info" strokeWidth={1.5} />
            <div>
              <p className="text-xs text-muted">Wind Speed</p>
              <p className="text-xl font-bold text-fg">12 km/h</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4">
            <Gauge className="h-8 w-8 text-accent" strokeWidth={1.5} />
            <div>
              <p className="text-xs text-muted">Pressure</p>
              <p className="text-xl font-bold text-fg">1013 hPa</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
