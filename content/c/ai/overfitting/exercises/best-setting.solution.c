#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int best_k = 0;
    float best = 0.0f;
    for (int i = 0; i < n; i++) {
        int k;
        float training;
        float validation;
        scanf("%d %f %f", &k, &training, &validation);
        if (i == 0 || validation < best) {
            best = validation;
            best_k = k;
        }
    }
    printf("Best: k = %d, validation %.2f\n", best_k, best);
    return 0;
}
