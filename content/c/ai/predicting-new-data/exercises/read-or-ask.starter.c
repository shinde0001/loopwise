#include <stdio.h>

#define OUTPUTS 3

int main(void) {
    const int digit_at[OUTPUTS] = {0, 1, 7};
    (void)digit_at;
    float threshold, p[OUTPUTS];
    if (scanf("%f %f %f %f", &threshold, &p[0], &p[1], &p[2]) != 4) {
        return 1;
    }
    int best = 0;
    for (int k = 1; k < OUTPUTS; k++) {
        if (p[k] > p[best]) {
            best = k;
        }
    }
    /* This never asks a person. */
    printf("read as %d\n", best);
    return 0;
}
