#include <stdio.h>
#include <math.h>

int main(void) {
    int n;
    float train[100];
    if (scanf("%d", &n) != 1 || n < 1 || n > 100) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%f", &train[i]) != 1) {
            return 1;
        }
    }
    float sum = 0.0f, squares = 0.0f;
    for (int i = 0; i < n; i++) {
        sum += train[i];
    }
    float mean = sum / n;
    for (int i = 0; i < n; i++) {
        squares += (train[i] - mean) * (train[i] - mean);
    }
    float spread = sqrtf(squares / n);

    printf("mean %.2f spread %.2f\n", mean, spread);
    float fresh;
    while (scanf("%f", &fresh) == 1) {
        printf("%.2f\n", (fresh - mean) / spread);
    }
    return 0;
}
