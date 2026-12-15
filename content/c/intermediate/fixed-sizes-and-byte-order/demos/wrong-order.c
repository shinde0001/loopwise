#include <stdio.h>
#include <stdint.h>
#include <inttypes.h>
#include <string.h>

int main(void) {
    const uint8_t arrived[4] = {0, 0, 1, 2};
    uint32_t copied = 0;
    memcpy(&copied, arrived, 4);
    printf("copied  %" PRIu32 "\n", copied);
    uint32_t built = ((uint32_t)arrived[0] << 24) | ((uint32_t)arrived[1] << 16) | ((uint32_t)arrived[2] << 8) | arrived[3];
    printf("built   %" PRIu32 "\n", built);
    return 0;
}
