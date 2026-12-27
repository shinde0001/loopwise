#include <stdio.h>

enum { WINDOW = 4 };

int main(void) {
    float readings[10] = {30, 30, 30, 1000000000, 30, 30, 30, 30, 30, 30};
    float ring[WINDOW] = {0};
    float kept = 0.0f;
    for (int m = 0; m < 10; m++) {
        kept = kept - ring[m % WINDOW] + readings[m];
        ring[m % WINDOW] = readings[m];
    }
    float fresh = 0.0f;
    for (int i = 0; i < WINDOW; i++) {
        fresh += ring[i];
    }
    printf("mean from the sum that is kept: %.2f\n", kept / WINDOW);
    printf("mean from a fresh sum:          %.2f\n", fresh / WINDOW);
    return 0;
}
