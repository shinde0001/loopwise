#include <stdio.h>

int main(void) {
    float x[4] = {1.0f, 2.0f, 3.0f, 4.0f};
    float y[4] = {3.0f, 5.0f, 7.0f, 9.0f};
    float weight = 0.0f;
    float bias = 0.0f;
    if (scanf("%f %f", &weight, &bias) != 2) {
        return 1;
    }
    for (int i = 0; i < 4; i++) {
        float p = weight * x[i] + bias;
        float miss = p - y[i];
        printf("%+.2f\n", miss);
    }
    return 0;
}
