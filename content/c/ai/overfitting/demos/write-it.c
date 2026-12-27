#include <stdio.h>

int main(void) {
    int k[6] = {12, 8, 5, 3, 2, 1};
    float training[6] = {10.89f, 4.34f, 2.27f, 1.29f, 0.91f, 0.00f};
    float validation[6] = {10.23f, 4.19f, 1.75f, 1.46f, 1.83f, 3.16f};
    int best = 0;
    for (int i = 1; i < 6; i++) {
        if (validation[i] < validation[best]) {
            best = i;
        }
    }
    printf("choose k = %d, validation %.2f\n", k[best], validation[best]);
    printf("its training loss is %.2f\n", training[best]);
    return 0;
}
