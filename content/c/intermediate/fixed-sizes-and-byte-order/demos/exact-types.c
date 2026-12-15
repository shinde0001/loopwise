#include <stdio.h>
#include <stdint.h>
#include <inttypes.h>

int main(void) {
    uint8_t small = 200;
    int32_t balance = -1500;
    uint32_t counter = 4000000000u;
    int64_t big = 5000000000;
    printf("small   %" PRIu8 "\n", small);
    printf("balance %" PRId32 "\n", balance);
    printf("counter %" PRIu32 " = 0x%" PRIX32 "\n", counter, counter);
    printf("big     %" PRId64 "\n", big);
    printf("INT32_MAX  %" PRId32 "\n", INT32_MAX);
    printf("UINT16_MAX %d\n", UINT16_MAX);
    return 0;
}
