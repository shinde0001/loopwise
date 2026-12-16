#include <stdio.h>

int main(void) {
    int bits = 40;
    unsigned int flag = 1u << bits;
    printf("%u\n", flag);
    return 0;
}
