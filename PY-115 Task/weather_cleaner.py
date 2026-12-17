import csv
from pathlib import Path

from fill_missing_temperatures import fill_missing_temperatures
from detect_temperature_spikes import detect_temperature_spikes

INPUT_FILE = Path(__file__).with_name("weather.csv")
cleaning_log = []

def main():
    cleaning_log.clear()
    records = load_records()
    records = detect_temperature_spikes(records, cleaning_log)
    records = fill_missing_temperatures(records, cleaning_log)
    display(records)
    
if __name__ == "__main__":
    main()