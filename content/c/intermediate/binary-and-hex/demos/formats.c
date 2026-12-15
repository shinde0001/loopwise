#include <stdio.h>

int main(void) {
    unsigned n = 45;
    printf("%u in decimal\n", n);
    printf("%x in hex, small letters\n", n);
    printf("%X in hex, capital letters\n", n);
    printf("%o in octal\n", n);
    printf("%#x with a prefix\n", n);
    printf("[%08X] eight places, filled with zeros\n", n);
    printf("[%02X] two places, for one byte\n", 5u);
    return 0;
}
