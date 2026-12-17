#Task 2

import statistics


def group_by_station(records):
    """Group records by station name."""
    stations = {}
    for row in records:
        station = row["station"]
        stations.setdefault(station, []).append(row)
    return stations


def detect_temperature_spikes(records, cleaning_log=None):
    """Replace temperatures more than 10 degrees from station median with None."""
    if cleaning_log is None:
        cleaning_log = []

    for station, data in group_by_station(records).items():
        temps = [row["temp_c"] for row in data if row["temp_c"] is not None]
        if not temps:
            continue

        median = statistics.median(temps)
        for row in data:
            temp = row["temp_c"]
            if temp is None:
                continue

            diff = abs(temp - median)
            if diff > 10:
                cleaning_log.append(
                    f"Temperature spike at {station} on {row['date']}: "
                    f"Temperature {temp}, Median {median}"
                )
                row["temp_c"] = None

    return records
