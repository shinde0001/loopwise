#include <stdio.h>
#include <stdint.h>
#include <inttypes.h>

int main(void) {
    uint32_t counter = 258;
    const unsigned char *p = (const unsigned char *)&counter;
    printf("value %" PRIu32 " = 0x%08" PRIX32 "\n", counter, counter);
    for (int i = 0; i < 4; i++) {
        printf("byte %d: %02X\n", i, p[i]);
    }
    return 0;
}
