#include <stdio.h>

int main(void) {
    unsigned n = 16;
    printf("%x or %#x\n", n, n);
    printf("%x or %#x\n", 0u, 0u);
    return 0;
}
