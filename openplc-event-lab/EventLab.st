PROGRAM EventLab
VAR
    Boot : ARRAY [1..7] OF INT := [1, 1, 1, 2, 1, 1, 2];
    Counter : ARRAY [1..7] OF INT := [42, 42, 42, 42, 43, 42, 43];
    Batch : ARRAY [1..7] OF INT := [101, 101, 999, 202, 101, 101, 202];
    Expected : ARRAY [1..7] OF INT := [1, 2, 3, 1, 1, 2, 4];
    SeenBoot : ARRAY [1..3] OF INT;
    SeenCounter : ARRAY [1..3] OF INT;
    SeenBatch : ARRAY [1..3] OF INT;
    Used : INT := 0;
    RowNo : INT := 1;
    Slot : INT;
    MatchSlot : INT;
    Outcome : INT := 0;
    Failures : INT := 0;
    Finished : BOOL := FALSE;
END_VAR

IF NOT Finished THEN
    MatchSlot := 0;
    FOR Slot := 1 TO Used DO
        IF (SeenBoot[Slot] = Boot[RowNo]) AND
           (SeenCounter[Slot] = Counter[RowNo]) THEN
            MatchSlot := Slot;
        END_IF;
    END_FOR;

    IF MatchSlot > 0 THEN
        IF SeenBatch[MatchSlot] = Batch[RowNo] THEN
            Outcome := 2; (* Repeat *)
        ELSE
            Outcome := 3; (* Conflict: keep the original batch *)
        END_IF;
    ELSIF Used = 3 THEN
        Outcome := 4; (* Capacity reached: leave the ledger intact *)
    ELSE
        Used := Used + 1;
        SeenBoot[Used] := Boot[RowNo];
        SeenCounter[Used] := Counter[RowNo];
        SeenBatch[Used] := Batch[RowNo];
        Outcome := 1; (* New *)
    END_IF;

    IF Outcome <> Expected[RowNo] THEN
        Failures := Failures + 1;
    END_IF;

    IF RowNo = 7 THEN
        Finished := TRUE;
    ELSE
        RowNo := RowNo + 1;
    END_IF;
END_IF;
END_PROGRAM
