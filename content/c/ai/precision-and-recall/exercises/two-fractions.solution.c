#include <stdio.h>

int main(void) {
    int right_alarms;
    int false_alarms;
    int missed;
    scanf("%d %d %d", &right_alarms, &false_alarms, &missed);
    printf("Precision: %.2f\n", (float)right_alarms / (right_alarms + false_alarms));
    printf("Recall: %.2f\n", (float)right_alarms / (right_alarms + missed));
    return 0;
}
