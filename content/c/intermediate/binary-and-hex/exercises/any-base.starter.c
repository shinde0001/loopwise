#include <stdio.h>

int main(void) {
    unsigned n = 0;
    unsigned base = 0;
    if (scanf("%u %u", &n, &base) != 2 || base < 2 || base > 16) {
        return 1;
    }
    printf("%u\n", n);
    return 0;
}
