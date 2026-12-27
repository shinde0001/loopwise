#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) {
        return 1;
    }
    float sum = 0.0f;
    int known = 0;
    for (int i = 0; i < n; i++) {
        float degrees;
        if (scanf("%f", &degrees) != 1) {
            return 1;
        }
        sum += degrees;
        known++;
    }
    printf("known %d, missing %d\n", known, n - known);
    printf("mean %.1f\n", sum / known);
    return 0;
}
