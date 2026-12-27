#include <stdio.h>

int main(void) {
    float x[4] = {1.0f, 2.0f, 3.0f, 4.0f};
    float y[4] = {3.0f, 5.0f, 7.0f, 9.0f};
    float weight = 0.0f;
    float bias = 0.0f;
    if (scanf("%f %f", &weight, &bias) != 2) {
        return 1;
    }
    (void)y; /* Remove this line when you use y. */
    for (int i = 0; i < 4; i++) {
        float p = weight * x[i] + bias;
        float miss = p; /* This is not a miss yet. */
        printf("%+.2f\n", miss);
    }
    return 0;
}
