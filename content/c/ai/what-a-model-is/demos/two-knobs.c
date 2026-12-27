#include <stdio.h>

struct model {
    float weight;
    float bias;
};

float predict(struct model m, float x) {
    return m.weight * x + m.bias;
}

int main(void) {
    struct model settings[3] = {{0.0f, 0.0f}, {1.0f, 2.0f}, {2.0f, 1.0f}};
    for (int s = 0; s < 3; s++) {
        struct model m = settings[s];
        float p = predict(m, 3.0f);
        printf("weight %.1f, bias %.1f: %.1f boxes\n", m.weight, m.bias, p);
    }
    return 0;
}
