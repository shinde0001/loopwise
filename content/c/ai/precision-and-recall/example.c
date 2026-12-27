#include <stdio.h>
#define MINUTES 16

typedef struct {
    int right_alarms;
    int false_alarms;
    int missed;
} Counts;

Counts test(const float *x, const int *y, int n, float threshold) {
    Counts c = {0, 0, 0};
    for (int i = 0; i < n; i++) {
        int p = x[i] > threshold;
        if (p == 1 && y[i] == 1) {
            c.right_alarms++;
        } else if (p == 1) {
            c.false_alarms++;
        } else if (y[i] == 1) {
            c.missed++;
        }
    }
    return c;
}

int main(void) {
    float x[MINUTES] = {29, 30, 31, 30, 33, 36, 38, 41, 44, 30, 32, 35, 39, 47, 52, 29};
    int y[MINUTES] = {0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0};
    float thresholds[3] = {34.5f, 40.5f, 45.5f};
    for (int t = 0; t < 3; t++) {
        Counts c = test(x, y, MINUTES, thresholds[t]);
        int alarms = c.right_alarms + c.false_alarms;
        int faults = c.right_alarms + c.missed;
        float precision = (float)c.right_alarms / alarms;
        float recall = (float)c.right_alarms / faults;
        printf("above %.1f: %d alarms, precision %.2f, recall %.2f\n", thresholds[t], alarms, precision, recall);
    }
    return 0;
}
