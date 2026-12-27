#include <stdio.h>

static float weighted_sum(const float x[2]) {
    /* The weights belong to: customers in hundreds, degrees outside. */
    const float weights[2] = {2.0f, 0.1f};
    return weights[0] * x[0] + weights[1] * x[1] + 1.0f;
}

int main(void) {
    float right[2]   = {3.0f, 20.0f};    /* customers, degrees */
    float swapped[2] = {20.0f, 3.0f};    /* degrees, customers */
    printf("right order:   %.1f boxes\n", weighted_sum(right));
    printf("swapped order: %.1f boxes\n", weighted_sum(swapped));
    return 0;
}
