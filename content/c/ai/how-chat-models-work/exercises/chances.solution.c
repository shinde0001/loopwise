#include <math.h>
#include <stdio.h>

int main(void) {
    int n;
    float scores[10];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%f", &scores[i]);
    }

    float biggest = scores[0];
    for (int i = 1; i < n; i++) {
        if (scores[i] > biggest) {
            biggest = scores[i];
        }
    }
    float total = 0.0f;
    for (int i = 0; i < n; i++) {
        scores[i] = expf(scores[i] - biggest);
        total += scores[i];
    }
    for (int i = 0; i < n; i++) {
        printf("%.2f\n", scores[i] / total);
    }
    return 0;
}
