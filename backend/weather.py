import json
from datetime import date, timedelta
from urllib.request import urlopen

CITIES = {
    "Jaipur": (26.91, 75.79), "Agra": (27.18, 78.01), "Rishikesh": (30.09, 78.27),
    "Manali": (32.24, 77.19), "Goa": (15.49, 73.83),
}

def get_weather(destination: str, start: date, days: int):
    coords = CITIES.get(destination.strip().title())
    if coords is None:
        return []

    url = (
        "https://api.open-meteo.com/v1/forecast"
        f"?latitude={coords[0]}&longitude={coords[1]}"
        "&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max"
        "&timezone=auto&forecast_days=16"
    )

    try:
        with urlopen(url, timeout=10) as response:
            daily = json.load(response)["daily"]
    except (OSError, ValueError, KeyError):
        return []

    end = start + timedelta(days=days - 1)
    result = []
    for day, high, low, rain in zip(daily["time"], daily["temperature_2m_max"],
                                    daily["temperature_2m_min"], daily["precipitation_probability_max"]):
        if start <= date.fromisoformat(day) <= end:
            result.append({"date": day, "max": high, "min": low, "rain": rain})
    return result