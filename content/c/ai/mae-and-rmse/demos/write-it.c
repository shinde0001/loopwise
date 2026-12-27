#include <math.h>
#include <stdio.h>

int main(void) {
    float p[4] = {3, 5, 7, 9};
    float y[4] = {4, 5, 6, 11};
    float plain = 0.0f;
    float squared = 0.0f;
    for (int i = 0; i < 4; i++) {
        float miss = p[i] - y[i];
        plain += fabsf(miss);
        squared += miss * miss;
        printf("day %d: miss %.1f\n", i + 1, miss);
    }
    printf("MAE %.2f\n", plain / 4);
    printf("RMSE %.2f\n", sqrtf(squared / 4));
    return 0;
}
