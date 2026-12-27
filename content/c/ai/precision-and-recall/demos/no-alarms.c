#include <stdio.h>

void show_precision(int right_alarms, int alarms) {
    if (alarms == 0) {
        printf("precision: no alarms, so there is no answer\n");
        return;
    }
    printf("precision: %.2f\n", (float)right_alarms / alarms);
}

int main(void) {
    show_precision(3, 4);
    show_precision(0, 5);
    show_precision(0, 0);
    return 0;
}
