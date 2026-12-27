#include <stdio.h>

int main(void) {
    long long millions;
    int bits;
    scanf("%lld %d", &millions, &bits);
    long long bytes = millions * 1000000 * bits / 8;
    printf("%lld million bytes\n", bytes / 1000000);
    return 0;
}
