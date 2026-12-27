#include <math.h>
#include <stdint.h>
#include <stdio.h>

enum { BITS = 8, ONE = 1 << BITS };

int32_t to_fixed(float value) {
    return (int32_t)lroundf(value * ONE);
}

int main(void) {
    float values[4] = {1.0f, 0.5f, -2.25f, 0.3f};
    for (int i = 0; i < 4; i++) {
        int32_t stored = to_fixed(values[i]);
        printf("%6.3f is stored as %5d, which means %8.5f\n", values[i], stored, (double)stored / ONE);
    }
    return 0;
}
