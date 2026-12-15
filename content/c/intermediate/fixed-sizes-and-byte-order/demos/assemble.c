#include <stdio.h>
#include <stdint.h>
#include <inttypes.h>

int main(void) {
    const uint8_t arrived[4] = {0, 0, 1, 2};
    uint32_t counter = 0;
    for (int i = 0; i < 4; i++) {
        counter = (counter << 8) | arrived[i];
    }
    printf("%" PRIu32 "\n", counter);
    return 0;
}
