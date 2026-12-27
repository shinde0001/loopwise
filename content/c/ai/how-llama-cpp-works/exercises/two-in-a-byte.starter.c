#include <stdint.h>
#include <stdio.h>

uint8_t pack(int a, int b) {
    return (uint8_t)(a + b); // Put a + 8 into the right half and b + 8 into the left half.
}

int first_of(uint8_t packed) {
    return packed; // Take the right half out, and take the 8 away.
}

int second_of(uint8_t packed) {
    return packed; // Take the left half out, and take the 8 away.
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
