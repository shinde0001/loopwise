#include <stdio.h>

enum { WINDOW = 5 };

static float ring[WINDOW];
static int count = 0;

float mean_with(float reading) {
    ring[count % WINDOW] = reading;
    count++;
    int filled = count < WINDOW ? count : WINDOW;
    float sum = 0.0f;
    for (int i = 0; i < filled; i++) {
        sum += ring[i];
    }
    return sum / filled;
}

int main(void) {
    static const float day[] = {30.0f, 30.5f, 29.5f, 30.0f, 30.0f, 35.0f, 36.0f};
    int minutes = sizeof day / sizeof day[0];
    for (int m = 0; m < minutes; m++) {
        float mean = mean_with(day[m]);
        printf("minute %d: %.1f, mean of the last %d: %.2f\n", m + 1, day[m], count < WINDOW ? count : WINDOW, mean);
    }
    printf("a whole day:  %zu bytes\n", 24 * 60 * sizeof(float));
    printf("the ring:     %zu bytes\n", sizeof ring);
    return 0;
}
