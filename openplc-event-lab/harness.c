/* Host-only test of MATIEC-generated code. No hardware or network. */
#include <stdio.h>
#include "iec_types_all.h"
#include "accessor.h"
#include "iec_std_lib.h"
TIME __CURRENT_TIME = {0, 0}; /* No timer blocks are used by this lab. */
#include "POUS.h"
#include "POUS.c"
int main(void) {
    EVENTLAB_data__ data = {0};
    const int expected[7] = {1, 2, 3, 1, 1, 2, 4};
    EVENTLAB_init__(&data, 0);
    for (int i = 0; i < 7; ++i) {
        EVENTLAB_body__(&data);
        int actual = __GET_VAR(data.OUTCOME,);
        printf("scan=%d outcome=%d expected=%d\n", i+1, actual, expected[i]);
        if (actual != expected[i]) return 1;
    }
    if (!__GET_VAR(data.FINISHED,) || __GET_VAR(data.FAILURES,) != 0 ||
        __GET_VAR(data.USED,) != 3) return 2;
    EVENTLAB_body__(&data);
    if (__GET_VAR(data.USED,) != 3 || __GET_VAR(data.FAILURES,) != 0) return 3;
    puts("finished=1 failures=0 used=3 frozen=1");
    return 0;
}
