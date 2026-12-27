#include <math.h>
#include <stdint.h>
#include <stdio.h>

int main(void) {
    float weights[3];
    int x[3];
    for (int i = 0; i < 3; i++) {
        scanf("%f", &weights[i]);
    }
    for (int i = 0; i < 3; i++) {
        scanf("%d", &x[i]);
    }

    int8_t small[3] = {0, 0, 0};
    int sum = 0;
    float scale = 1.0f;
    // 1. Find the largest weight without its sign. 2. Calculate the scale.
    // 3. Fill small with rounded whole numbers. 4. Add the products in sum.
    printf("%d %d %d\n", small[0], small[1], small[2]);
    printf("z = %.2f\n", sum * scale);
    return 0;
}
