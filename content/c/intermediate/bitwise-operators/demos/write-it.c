#include <stdio.h>

int main(void) {
    unsigned status = 0x2D;
    for (int i = 7; i >= 0; i--) {
        printf("%u", (status >> i) & 1);
    }
    printf("\n");
    printf("Low half:  %X\n", status & 0x0F);
    printf("High half: %X\n", status >> 4);
    return 0;
}
