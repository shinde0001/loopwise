#include <math.h>
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    float plain = 0.0f;
    float squared = 0.0f;
    float worst = 0.0f;
    int worst_day = 1;
    for (int i = 0; i < n; i++) {
        float p;
        float y;
        scanf("%f %f", &p, &y);
        float miss = fabsf(p - y);
        plain += miss;
        squared += miss * miss;
        if (miss > worst) {
            worst = miss;
            worst_day = i + 1;
        }
    }
    printf("MAE: %.2f, RMSE: %.2f\n", plain / n, sqrtf(squared / n));
    printf("Worst day: %d, miss %.1f\n", worst_day, worst);
    printf("MAE without it: %.2f\n", (plain - worst) / (n - 1));
    return 0;
}
