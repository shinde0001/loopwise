#include <math.h>
#include <stdio.h>

int main(void) {
    float x[4] = {1.5f, 2.5f, 3.5f, 4.5f};
    float y[4] = {4, 7, 8, 9};
    float train_mean = 6.0f;
    float line = 0.0f;
    float lazy = 0.0f;
    for (int i = 0; i < 4; i++) {
        line += fabsf(2.0f * x[i] + 1.0f - y[i]);
        lazy += fabsf(train_mean - y[i]);
    }
    printf("line: MAE %.2f boxes\n", line / 4);
    printf("lazy: MAE %.2f boxes\n", lazy / 4);
    return 0;
}
