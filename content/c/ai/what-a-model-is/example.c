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
    printf("weight bias |  x=1  x=2  x=3  x=4\n");
    for (int s = 0; s < 3; s++) {
        printf("%6.1f %4.1f |", settings[s].weight, settings[s].bias);
        for (int x = 1; x <= 4; x++) {
            printf(" %4.1f", predict(settings[s], (float)x));
        }
        printf("\n");
    }
    printf("size of one model: %zu bytes\n", sizeof(struct model));
    return 0;
}
