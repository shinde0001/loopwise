#include <stdio.h>

int main(void) {
    long long millions;
    int bits;
    scanf("%lld %d", &millions, &bits);
    long long bytes = 0; // Calculate the bytes of all weights.
    printf("%lld million bytes\n", bytes / 1000000);
    return 0;
}
