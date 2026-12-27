#include <stdint.h>
#include <stdio.h>

int main(void) {
    int a = 5;
    int b = -3;
    uint8_t packed = (uint8_t)((a + 8) | ((b + 8) << 4));
    int first = (packed & 0x0F) - 8;
    int second = (packed >> 4) - 8;
    printf("one byte: 0x%02X\n", packed);
    printf("two weights: %d and %d\n", first, second);
    return 0;
}
