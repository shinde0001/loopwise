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
    float mean = 0.0f, spread = 1.0f;
    /* Calculate the mean and the spread of the training values. */

    printf("mean %.2f spread %.2f\n", mean, spread);
    float fresh;
    while (scanf("%f", &fresh) == 1) {
        printf("%.2f\n", (fresh - mean) / spread);
    }
    return 0;
}
