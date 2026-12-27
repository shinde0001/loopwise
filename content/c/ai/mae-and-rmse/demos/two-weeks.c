#include <math.h>
#include <stdio.h>

void show(const char *name, const float *miss, int n) {
    float plain = 0.0f;
    float squared = 0.0f;
    for (int i = 0; i < n; i++) {
        plain += fabsf(miss[i]);
        squared += miss[i] * miss[i];
    }
    printf("%s: MAE %.2f, RMSE %.2f\n", name, plain / n, sqrtf(squared / n));
}

int main(void) {
    float steady[4] = {1, 1, 1, 1};
    float one_big[4] = {0, 0, 0, 4};
    show("four small misses", steady, 4);
    show("one big miss     ", one_big, 4);
    return 0;
}
