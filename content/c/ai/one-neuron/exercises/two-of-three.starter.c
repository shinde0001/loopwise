#include <stdio.h>

int main(void) {
    float weights[3] = {0.0f, 0.0f, 0.0f};
    float bias = 0.0f;
    int x[3];
    if (scanf("%d %d %d", &x[0], &x[1], &x[2]) != 3) return 1;
    float z = bias;
    for (int j = 0; j < 3; j++) {
        z += weights[j] * x[j];
    }
    printf("%s\n", z > 0.0f ? "alarm" : "quiet");
    return 0;
}
