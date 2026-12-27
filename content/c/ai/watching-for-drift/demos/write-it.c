#include <stdio.h>
#include <math.h>

#define WINDOW 4

int main(void) {
    const float usual = 250, spread = 20, limit = 1.0f;
    const float days[] = {245, 260, 390, 240, 255, 270, 275, 285, 290, 300};
    const int count = sizeof days / sizeof days[0];
    float last[WINDOW] = {0};
    float sum = 0;

    for (int i = 0; i < count; i++) {
        sum -= last[i % WINDOW];
        last[i % WINDOW] = days[i];
        sum += days[i];
        if (i + 1 < WINDOW) {
            continue;
        }
        float moved = fabsf(sum / WINDOW - usual) / spread;
        printf("day %2d: mean of the last %d is %.2f, moved %.2f%s\n",
               i + 1, WINDOW, sum / WINDOW, moved, moved > limit ? "  strange" : "");
    }
    return 0;
}
