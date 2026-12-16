CREATE TABLE anesda_demo_exchange (
    event_key CHAR(64) PRIMARY KEY,
    digest CHAR(64) NOT NULL,
    payload TEXT NOT NULL
);
