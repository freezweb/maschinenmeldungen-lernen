"""Offline MQTT subscription overlap check for a supplied topic inventory."""
import argparse
import json
from itertools import combinations
from pathlib import Path


def validate(value, is_filter=False):
    if not isinstance(value, str) or not value or "\x00" in value:
        raise ValueError("Expected a nonempty MQTT string without NUL")
    if len(value.encode("utf-8", errors="strict")) > 65535:
        raise ValueError("MQTT string exceeds 65535 UTF-8 bytes")
    if is_filter:
        if value.startswith("$share/"):
            raise ValueError("Shared subscriptions are outside this check")
        levels = value.split("/")
        for i, level in enumerate(levels):
            if "+" in level and level != "+":
                raise ValueError("+ must occupy an entire level")
            if "#" in level and (level != "#" or i != len(levels) - 1):
                raise ValueError("# must occupy the final entire level")
    elif "+" in value or "#" in value:
        raise ValueError("Topic names cannot contain wildcards")
    return value


def matches(topic_filter, topic):
    validate(topic_filter, True)
    validate(topic)
    if topic.startswith("$") and topic_filter[0] in "+#":
        return False
    pattern, levels = topic_filter.split("/"), topic.split("/")
    for i, part in enumerate(pattern):
        if part == "#":
            return True
        if i >= len(levels) or (part != "+" and part != levels[i]):
            return False
    return len(pattern) == len(levels)


def audit(filters, topics):
    if not isinstance(filters, list) or not isinstance(topics, list):
        raise ValueError("filters and topics must be arrays")
    for item in filters:
        validate(item, True)
    for item in topics:
        validate(item)
    return [
        {"filter_indices": [a, b], "topic": topic}
        for a, b in combinations(range(len(filters)), 2)
        for topic in sorted(set(topics))
        if matches(filters[a], topic) and matches(filters[b], topic)
    ]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("inventory", type=Path)
    args = parser.parse_args()
    try:
        data = json.loads(args.inventory.read_text(encoding="utf-8"))
        result = audit(data["filters"], data["topics"])
    except (OSError, ValueError, KeyError, TypeError) as exc:
        parser.exit(2, f"Invalid inventory: {exc}\n")
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
