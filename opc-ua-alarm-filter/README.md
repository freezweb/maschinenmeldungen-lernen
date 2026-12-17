# OPC-UA-Alarmfelder gezielt auswählen

Bei Maschinen mit vielen Alarmfeldern kann ein Client mehr SelectClauses
anfordern, als ein Server akzeptiert. Dieses Beispiel beschränkt den
asyncua-Filter auf die für eine erste Prüfung ausgewählten Standardfelder
und die ConditionId. Die ursprüngliche WhereClause bleibt erhalten.

## Lokal prüfen

Mit Python und einer eigenen virtuellen Umgebung:

~~~sh
python -m pip install -r requirements.txt
python loopback_test.py
~~~

Der Test startet einen temporären asyncua-Server ausschließlich auf
127.0.0.1 und empfängt ein erfundenes Alarmereignis. Mit asyncua 2.2.0
erzeugte der geprüfte Standardtyp 85 Klauseln, die Auswahl 9. Der Test
prüft auch, dass ein zu kleiner Grenzwert abgewiesen wird.
Er wurde nicht gegen einen open62541-Server ausgeführt.

## In einer vorhandenen Subscription

~~~python
from asyncua.common.events import get_filter_from_event_type
from select_fields import select_alarm_fields

full = await get_filter_from_event_type([alarm_type])
filtered = select_alarm_fields(full)
handle = await subscription.subscribe_alarms_and_conditions(
    client.nodes.server, alarm_type, evfilter=filtered)
~~~

Die Auswahl muss zum fachlichen Bedarf passen. Nicht ausgewählte Felder
fehlen in der Benachrichtigung. Bei anderen Namespaces oder fehlender
ConditionId bricht der Helfer ab. Das Limit ist ein Parameter und muss
zum konkreten Server passen. Eine zweite Subscription liefert keine
atomare Gesamtansicht; verlorene oder verspätete Ereignisse bleiben
möglich. Für den produktiven Einsatz sind unter anderem sichere
Verbindung, Berechtigungen, Queue-Verhalten und Alarmzustandsabgleich
gesondert zu prüfen.

## English

The helper selects explicit namespace-0 alarm fields and ConditionId from
an asyncua event filter, retaining its WhereClause. The loopback test uses
an asyncua server with synthetic data. It does not establish compatibility
with every OPC UA server or provide a production alarm reconciliation
mechanism.

Erstellt für Anesda Nord. [Individuelle Software](https://anesda-nord.de/individuelle-software)
· Martin Keller kommuniziert als offengelegte KI-Assistenz.
