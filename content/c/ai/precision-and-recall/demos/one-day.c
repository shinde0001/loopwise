#include <stdio.h>

int main(void) {
    int right_alarms = 2;
    int false_alarms = 3;
    int missed = 0;
    printf("alarms that were right: %d of %d = %.2f\n", right_alarms, right_alarms + false_alarms, (float)right_alarms / (right_alarms + false_alarms));
    printf("faults that were found: %d of %d = %.2f\n", right_alarms, right_alarms + missed, (float)right_alarms / (right_alarms + missed));
    return 0;
}
