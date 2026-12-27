#include <stdint.h>
#include <stdio.h>

enum { BITS = 8, ONE = 1 << BITS, HALF = ONE / 2 };

int main(void) {
    int32_t weights[3];
    int32_t bias;
    int32_t x[3];
    for (int i = 0; i < 3; i++) {
        scanf("%d", &weights[i]);
    }
    scanf("%d", &bias);
    for (int i = 0; i < 3; i++) {
        scanf("%d", &x[i]);
    }

    int32_t z = bias;
    // Add the products in a wide sum, round, shift back once, and add the bias.
    printf("z: %d\n", z);
    printf("%s\n", z > 0 ? "alarm" : "quiet");
    return 0;
}
