#include <stdio.h>

int main(void) {
    unsigned char b = 0x2D;
    printf("%d\n", ~b);
    printf("%d\n", (unsigned char)~b);
    return 0;
}
