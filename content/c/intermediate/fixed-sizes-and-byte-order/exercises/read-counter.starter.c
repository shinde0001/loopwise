#include <stdio.h>
#include <stdint.h>
#include <inttypes.h>

int main(void) {
    unsigned b[4] = {0, 0, 0, 0};
    for (int i = 0; i < 4; i++) {
        if (scanf("%u", &b[i]) != 1 || b[i] > 255) {
            return 1;
        }
    }
    uint32_t first_is_big = 0;
    uint32_t first_is_small = 0;
    /* Build both numbers from the four bytes. */
    printf("%" PRIu32 " %" PRIu32 "\n", first_is_big, first_is_small);
    return 0;
}
