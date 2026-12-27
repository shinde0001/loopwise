#include <stdio.h>

int main(void) {
    int y[20] = {0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0};
    int right_alarms = 0;
    int faults = 0;
    for (int i = 0; i < 20; i++) {
        int p = 1;
        right_alarms += p == 1 && y[i] == 1;
        faults += y[i];
    }
    printf("recall %.2f, precision %.2f\n", (float)right_alarms / faults, right_alarms / 20.0f);
    return 0;
}
