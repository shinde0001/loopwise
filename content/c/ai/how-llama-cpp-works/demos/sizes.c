#include <stdio.h>

int main(void) {
    long long weights = 7000000000LL;
    int bits[4] = {32, 16, 8, 4};
    for (int i = 0; i < 4; i++) {
        long long bytes = weights * bits[i] / 8;
        printf("%2d bits for each weight: %.1f billion bytes\n", bits[i], bytes / 1e9);
    }
    return 0;
}
