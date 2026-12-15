#include <stdio.h>
#include <stdint.h>
#include <inttypes.h>

int main(void) {
    uint32_t v = 0;
    if (scanf("%" SCNu32, &v) != 1) {
        return 1;
    }
    uint32_t swapped = v;
    /* Turn the order of the four bytes around. */
    printf("%" PRIu32 "\n", swapped);
    return 0;
}
