#include <stdio.h>
#include <stdint.h>
#include <inttypes.h>

int main(void) {
    uint32_t v = 0;
    if (scanf("%" SCNu32, &v) != 1) {
        return 1;
    }
    uint32_t swapped = ((v & 0xFFu) << 24) | ((v & 0xFF00u) << 8) | ((v >> 8) & 0xFF00u) | (v >> 24);
    printf("%" PRIu32 "\n", swapped);
    return 0;
}
