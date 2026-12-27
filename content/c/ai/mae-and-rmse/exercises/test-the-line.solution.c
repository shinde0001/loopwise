#include <math.h>
#include <stdio.h>

int main(void) {
    float weight;
    float bias;
    int n;
    scanf("%f %f %d", &weight, &bias, &n);
    float plain = 0.0f;
    float squared = 0.0f;
    for (int i = 0; i < n; i++) {
        float x;
        float y;
        scanf("%f %f", &x, &y);
        float miss = weight * x + bias - y;
        plain += fabsf(miss);
        squared += miss * miss;
    }
    printf("MAE: %.2f\n", plain / n);
    printf("RMSE: %.2f\n", sqrtf(squared / n));
    return 0;
}
