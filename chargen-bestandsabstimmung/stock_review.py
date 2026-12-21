"""Offline review of a small synthetic stock snapshot. Never posts to an ERP."""
import json
import sys
from collections import Counter


def review(rows):
    if not isinstance(rows, list) or len(rows) > 100:
        raise ValueError("Expected at most 100 rows")
    keys = [(r.get("item"), r.get("warehouse")) if isinstance(r, dict) else (None, None)
            for r in rows]
    valid_key = lambda k: all(isinstance(v, str) and v.strip() for v in k)
    counts = Counter(k for k in keys if valid_key(k))
    result = {"review": [], "unchanged": [], "candidate": []}
    for index, (row, key) in enumerate(zip(rows, keys)):
        reason = None
        if not valid_key(key) or counts[key] != 1:
            reason = "missing or repeated item/warehouse identity"
        elif not isinstance(row.get("batch_tracked"), bool):
            reason = "unknown batch tracking"
        elif any(type(row.get(k)) is not int or row[k] < 0 for k in ("current", "target")):
            reason = "unknown or invalid piece quantity"
        elif row["batch_tracked"] and not (isinstance(row.get("bundle"), str) and row["bundle"].strip()):
            if row["current"] == row["target"] == 0:
                result["unchanged"].append({"row": index, "reason": "empty snapshot"})
                continue
            reason = "batch allocation requires review"
        if reason:
            result["review"].append({"row": index, "reason": reason})
        else:
            kind = "unchanged" if row["current"] == row["target"] else "candidate"
            result[kind].append({"row": index, "item": key[0], "warehouse": key[1]})
    return result


if __name__ == "__main__":
    print(json.dumps(review(json.load(sys.stdin)), indent=2))
