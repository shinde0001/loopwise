#include <stdio.h>
#include <stdint.h>
#include <inttypes.h>

uint32_t read_u32_be(const uint8_t *p) {
    return ((uint32_t)p[0] << 24) | ((uint32_t)p[1] << 16) | ((uint32_t)p[2] << 8) | (uint32_t)p[3];
}

int main(void) {
    const uint8_t packet[5] = {0x2D, 0x00, 0x00, 0x01, 0x02};
    uint8_t status = packet[0];
    uint32_t counter = read_u32_be(packet + 1);
    printf("Status:  0x%02" PRIX8 "\n", status);
    printf("Counter: %" PRIu32 "\n", counter);
    printf("In bytes: %02X %02X %02X %02X\n", packet[1], packet[2], packet[3], packet[4]);
    return 0;
}
