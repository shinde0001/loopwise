#include <stdint.h>
#include <stdio.h>

enum { BITS = 8, ONE = 1 << BITS, HALF = ONE / 2 };

int main(void) {
    int32_t weight = 77;
    int32_t x = 5;
    int32_t cut = 0;
    int32_t rounded = 0;
    int32_t late = 0;
    for (int i = 0; i < 100; i++) {
        cut += (weight * x) >> BITS;
        rounded += (weight * x + HALF) >> BITS;
        late += weight * x;
    }
    late = (late + HALF) >> BITS;
    printf("exact:           %.2f\n", 100 * 77 * 5 / 256.0);
    printf("cut each time:   %d\n", cut);
    printf("round each time: %d\n", rounded);
    printf("shift once:      %d\n", late);
    return 0;
}
