"""Select a bounded, explicit set of OPC UA alarm fields for asyncua."""
from copy import deepcopy
from asyncua import ua

DEFAULT_FIELDS = frozenset({
    "EventId", "EventType", "Time", "SourceNode",
    "Message", "Severity", "ConditionName", "Retain",
})


def select_alarm_fields(event_filter, names=DEFAULT_FIELDS, limit=64):
    """Return a copy selecting namespace-0 fields and the ConditionId operand."""
    names = frozenset(names)
    if not {"EventId", "EventType"} <= names:
        raise ValueError("EventId and EventType must be selected")
    selected = []
    found = set()
    condition_ids = 0
    for operand in event_filter.SelectClauses:
        path = operand.BrowsePath
        if len(path) == 1 and path[0].NamespaceIndex == 0 and path[0].Name in names:
            if path[0].Name in found:
                raise ValueError("Duplicate selected field")
            found.add(path[0].Name)
            selected.append(operand)
        elif (not path and operand.AttributeId == ua.AttributeIds.NodeId
              and operand.TypeDefinitionId == ua.NodeId(ua.ObjectIds.ConditionType)):
            condition_ids += 1
            selected.append(operand)
    if found != names or condition_ids != 1:
        raise ValueError("Required fields or ConditionId are missing")
    if not 0 < len(selected) <= limit:
        raise ValueError("Selected field count exceeds the configured limit")
    result = deepcopy(event_filter)
    result.SelectClauses = deepcopy(selected)
    return result
