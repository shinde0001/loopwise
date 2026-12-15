#include <stdio.h>
#include <stdint.h>
#include <inttypes.h>

int main(void) {
    const uint8_t arrived[4] = {200, 1, 2, 3};
    uint32_t counter = arrived[0] << 24 | arrived[1] << 16 | arrived[2] << 8 | arrived[3];
    printf("%" PRIu32 "\n", counter);
    return 0;
}
