#include <stdio.h>

int main(void) {
    int n;
    float threshold;
    scanf("%d %f", &n, &threshold);
    int alarms = 0;
    int faults = 0;
    int both = 0;
    for (int i = 0; i < n; i++) {
        float x;
        int y;
        scanf("%f %d", &x, &y);
        int p = x > threshold;
        alarms += p;
        faults += y;
        both += p && y;
    }
    if (alarms == 0) {
        printf("Precision: no alarms\n");
    } else {
        printf("Precision: %.2f\n", (float)both / alarms);
    }
    if (faults == 0) {
        printf("Recall: no faults\n");
    } else {
        printf("Recall: %.2f\n", (float)both / faults);
    }
    return 0;
}
