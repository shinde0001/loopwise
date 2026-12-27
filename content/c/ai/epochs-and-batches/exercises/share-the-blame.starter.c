#include <stdio.h>

int main(void) {
    float x = 0.0f;
    float hidden = 0.0f;
    float weights[2] = {0.0f, 0.0f};
    float p[2] = {0.0f, 0.0f};
    float y[2] = {1.0f, 0.0f};
    if (scanf("%f %f %f %f %f %f", &x, &hidden, &weights[0], &weights[1], &p[0], &p[1]) != 6) {
        return 1;
    }
    float sum = 0.0f;
    for (int i = 0; i < 2; i++) {
        float blame = 2 * (p[i] - y[i]) / 2 * p[i] * (1 - p[i]);
        printf("output %d blame %.3f\n", i, blame);
        sum += blame; /* Does every output send back the same share? */
    }
    float hidden_blame = sum; /* One factor is missing here. */
    printf("hidden blame %.3f\n", hidden_blame);
    printf("hidden weight slope %.3f\n", hidden_blame * x);
    return 0;
}
