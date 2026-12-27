#include <stdio.h>
#include <math.h>

int main(void) {
    float train[] = {27.0f, 29.0f, 31.0f, 33.0f};
    float fresh[] = {30.0f, 35.0f, 75.0f};
    int n = sizeof train / sizeof train[0];
    float sum = 0.0f, squares = 0.0f;

    for (int i = 0; i < n; i++) {
        sum += train[i];
    }
    float mean = sum / n;
    for (int i = 0; i < n; i++) {
        squares += (train[i] - mean) * (train[i] - mean);
    }
    float spread = sqrtf(squares / n);
    printf("mean %.2f, spread %.2f\n", mean, spread);

    for (int i = 0; i < 3; i++) {
        printf("%.0f -> %.2f\n", fresh[i], (fresh[i] - mean) / spread);
    }
    return 0;
}
