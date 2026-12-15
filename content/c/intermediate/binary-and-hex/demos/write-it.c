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
    for (unsigned n = 0; n <= 20; n++) {
        printf("%3u  %02X  ", n, n);
        print_binary(n);
        printf("\n");
    }
    return 0;
}
