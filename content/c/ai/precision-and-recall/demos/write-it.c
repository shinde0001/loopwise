#include <stdio.h>

int main(void) {
    float x[8] = {30, 34, 37, 31, 42, 45, 33, 50};
    int y[8] = {0, 0, 1, 0, 0, 1, 0, 1};
    float threshold = 40.0f;
    int alarms = 0;
    int faults = 0;
    int both = 0;
    for (int i = 0; i < 8; i++) {
        int p = x[i] > threshold;
        alarms += p;
        faults += y[i];
        both += p && y[i];
    }
    printf("precision %d of %d\n", both, alarms);
    printf("recall    %d of %d\n", both, faults);
    return 0;
}
