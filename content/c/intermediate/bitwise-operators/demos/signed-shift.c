#include <stdio.h>

int main(void) {
    int n = -16;
    unsigned u = 0xFFFFFFF0u;
    printf("%d %d\n", n >> 2, n / 4);
    printf("%u\n", u >> 2);
    return 0;
}
