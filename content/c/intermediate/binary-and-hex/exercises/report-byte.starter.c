#include <stdio.h>

int main(void) {
    unsigned status = 0;
    if (scanf("%u", &status) != 1) {
        return 1;
    }
    printf("Hex: %u\n", status);
    printf("Octal: %u\n", status);
    return 0;
}
