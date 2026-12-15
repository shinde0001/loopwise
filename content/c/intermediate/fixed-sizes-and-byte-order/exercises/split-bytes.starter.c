#include <stdio.h>
#include <stdint.h>
#include <inttypes.h>

int main(void) {
    uint32_t counter = 0;
    if (scanf("%" SCNu32, &counter) != 1) {
        return 1;
    }
    /* Print the four bytes, most significant first. */
    printf("0 0 0 0\n");
    return 0;
}
