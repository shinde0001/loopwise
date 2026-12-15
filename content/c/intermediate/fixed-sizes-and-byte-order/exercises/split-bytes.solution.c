#include <stdio.h>
#include <stdint.h>
#include <inttypes.h>

int main(void) {
    uint32_t counter = 0;
    if (scanf("%" SCNu32, &counter) != 1) {
        return 1;
    }
    printf("%u %u %u %u\n", (unsigned)((counter >> 24) & 255), (unsigned)((counter >> 16) & 255),
           (unsigned)((counter >> 8) & 255), (unsigned)(counter & 255));
    return 0;
}
