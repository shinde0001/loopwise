#include <stdio.h>

int main(void) {
    int share, factor;
    if (scanf("%d %d", &share, &factor) != 2) {
        return 1;
    }
    // The rest of the program needs the same time as before. Only the part of the function becomes smaller.
    double new_time = 100;
    printf("New time: %.1f percent, speed-up: %.2f\n", new_time, 100 / new_time);
    return 0;
}
