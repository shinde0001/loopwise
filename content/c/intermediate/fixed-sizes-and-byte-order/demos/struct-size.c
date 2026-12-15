#include <stdio.h>
#include <stdint.h>

struct packet {
    uint8_t status;
    uint32_t counter;
};

int main(void) {
    printf("members: %zu bytes\n", sizeof(uint8_t) + sizeof(uint32_t));
    printf("struct:  %zu bytes\n", sizeof(struct packet));
    return 0;
}
