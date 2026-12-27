#include <stdio.h>

int main(void) {
    int n;
    float x[100];
    int y[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%f %d", &x[i], &y[i]);
    }
    float lowest = 0.0f;
    // Find the lowest temperature of a fault. Then count the alarms at or above it.
    int alarms = 0;
    int faults = 0;
    printf("Alarm from %.1f\n", lowest);
    printf("Precision: %d of %d\n", faults, alarms);
    return 0;
}
