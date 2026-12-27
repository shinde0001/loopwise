#include <stdio.h>

enum { WINDOW = 4 };

int main(void) {
    static int ring[WINDOW];
    int readings[] = {30, 30, 30, 30, 42, 30, 30, 30, 30};
    int minutes = sizeof readings / sizeof readings[0];
    int sum = 0;

    for (int m = 0; m < minutes; m++) {
        int place = m % WINDOW;
        sum = sum - ring[place] + readings[m];
        ring[place] = readings[m];
        if (m + 1 >= WINDOW) {
            printf("minute %d: mean %.2f\n", m + 1, (float)sum / WINDOW);
        }
    }
    printf("memory for the readings: %zu bytes\n", sizeof ring);
    return 0;
}
