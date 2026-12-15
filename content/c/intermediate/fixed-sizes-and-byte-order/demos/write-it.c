#include <stdio.h>
#include <stdint.h>
#include <inttypes.h>

void put_u32_be(uint8_t *out, uint32_t value) {
    out[0] = (uint8_t)(value >> 24);
    out[1] = (uint8_t)(value >> 16);
    out[2] = (uint8_t)(value >> 8);
    out[3] = (uint8_t)value;
}

int main(void) {
    uint8_t wire[4];
    put_u32_be(wire, 258);
    printf("%d %d %d %d\n", wire[0], wire[1], wire[2], wire[3]);
    put_u32_be(wire, 0x01020304);
    printf("%d %d %d %d\n", wire[0], wire[1], wire[2], wire[3]);
    put_u32_be(wire, 4000000000u);
    printf("%d %d %d %d\n", wire[0], wire[1], wire[2], wire[3]);
    return 0;
}
