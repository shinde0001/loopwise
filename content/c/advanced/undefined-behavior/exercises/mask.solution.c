#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 0 || n > 100) {
        return 1;
    }
    unsigned int mask = 0;
    if (n < 32) {
        mask = 1u << n;
    }
    printf("%u\n", mask);
    return 0;
}
