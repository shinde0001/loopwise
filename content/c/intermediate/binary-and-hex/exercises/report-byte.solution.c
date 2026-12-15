#include <stdio.h>

int main(void) {
    unsigned status = 0;
    if (scanf("%u", &status) != 1) {
        return 1;
    }
    printf("Hex: %02X\n", status);
    printf("Octal: %o\n", status);
    return 0;
}
