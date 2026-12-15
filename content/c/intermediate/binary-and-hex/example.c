#include <stdio.h>

void print_binary(unsigned value) {
    char digits[8];
    for (int i = 7; i >= 0; i--) {
        digits[i] = '0' + value % 2;
        value = value / 2;
    }
    for (int i = 0; i < 8; i++) {
        printf("%c", digits[i]);
    }
}

int main(void) {
    unsigned status = 0x2D;
    printf("decimal %u, hex %02X, octal %o, binary ", status, status, status);
    print_binary(status);
    printf("\n");
    return 0;
}
