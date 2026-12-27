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
    int faults = 0;
    for (int i = 0; i < n; i++) {
        if (y[i] == 1) {
            if (faults == 0 || x[i] < lowest) {
                lowest = x[i];
            }
            faults++;
        }
    }
    int alarms = 0;
    for (int i = 0; i < n; i++) {
        alarms += x[i] >= lowest;
    }
    printf("Alarm from %.1f\n", lowest);
    printf("Precision: %d of %d\n", faults, alarms);
    return 0;
}
