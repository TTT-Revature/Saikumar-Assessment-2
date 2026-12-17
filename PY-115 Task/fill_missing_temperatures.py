# Task 3: 
def group_by_station(records):
    """Group records by station name."""
    stations = {}
    for row in records:
        station = row["station"]
        stations.setdefault(station, []).append(row)
    return stations


def fill_missing_temperatures(records, cleaning_log=None):
    """Fill missing temperatures using nearby station temperatures."""
    if cleaning_log is None:
        cleaning_log = []

    for station, data in group_by_station(records).items():
        data.sort(key=lambda row: row["date"])

        for i, row in enumerate(data):
            if row["temp_c"] is not None:
                continue

            before = None
            for j in range(i - 1, -1, -1):
                if data[j]["temp_c"] is not None:
                    before = data[j]["temp_c"]
                    break

            after = None
            for j in range(i + 1, len(data)):
                if data[j]["temp_c"] is not None:
                    after = data[j]["temp_c"]
                    break

            if before is not None and after is not None:
                filled = (before + after) / 2
            elif before is not None:
                filled = before
            elif after is not None:
                filled = after
            else:
                continue

            row["temp_c"] = filled
            cleaning_log.append(
                f"Filled missing temperature for {station} on {row['date']}: "
                f"set to {filled}"
            )

    return records

