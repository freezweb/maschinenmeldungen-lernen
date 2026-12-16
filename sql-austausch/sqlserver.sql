CREATE TABLE dbo.anesda_demo_exchange (
    event_key CHAR(64) NOT NULL PRIMARY KEY,
    digest CHAR(64) NOT NULL,
    payload NVARCHAR(MAX) NOT NULL
);
