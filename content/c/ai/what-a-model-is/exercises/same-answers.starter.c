#include <math.h>
#include <stdio.h>

struct model {
    float weight;
    float bias;
};

float predict(struct model m, float x) {
    return m.weight * x + m.bias;
}

int main(void) {
    struct model first = {0.0f, 0.0f};
    struct model second = {0.0f, 0.0f};
    if (scanf("%f %f %f %f", &first.weight, &first.bias, &second.weight, &second.bias) != 4) {
        return 1;
    }
    for (int x = 1; x <= 4; x++) {
        float a = predict(first, (float)x);
        float b = predict(second, (float)x);
        /* Compare a and b here. */
        printf("%d %.1f %.1f %s\n", x, a, b, "different");
    }
    return 0;
}
