#include <stdint.h>
#include <stdio.h>

uint8_t pack(int a, int b) {
    return (uint8_t)((a + 8) | ((b + 8) << 4));
}

int first_of(uint8_t packed) {
    return (packed & 0x0F) - 8;
}

int second_of(uint8_t packed) {
    return (packed >> 4) - 8;
}

int main(void) {
    int a;
    int b;
    while (scanf("%d %d", &a, &b) == 2) {
        uint8_t packed = pack(a, b);
        printf("0x%02X %d %d\n", packed, first_of(packed), second_of(packed));
    }
    return 0;
}
