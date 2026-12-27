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
        // Count the alarms, the faults, and the minutes that are both.
    }
    printf("Precision: %.2f\n", (float)both / alarms);
    printf("Recall: %.2f\n", (float)both / faults);
    return 0;
}
