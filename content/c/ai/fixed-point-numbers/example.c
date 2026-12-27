#include <stdint.h>
#include <stdio.h>

enum { BITS = 8, ONE = 1 << BITS, HALF = ONE / 2, INPUTS = 2 };

static const float weights[INPUTS] = {0.3f, -0.25f};
static const float bias = 0.125f;
static const int32_t fixed_weights[INPUTS] = {77, -64};
static const int32_t fixed_bias = 32;

float neuron_float(const float x[INPUTS]) {
    float z = bias;
    for (int i = 0; i < INPUTS; i++) {
        z += weights[i] * x[i];
    }
    return z;
}

int32_t neuron_fixed(const int32_t x[INPUTS]) {
    int64_t sum = 0;
    for (int i = 0; i < INPUTS; i++) {
        sum += (int64_t)fixed_weights[i] * x[i];
    }
    return (int32_t)((sum + HALF) >> BITS) + fixed_bias;
}

int main(void) {
    float x[INPUTS] = {1.5f, 2.0f};
    int32_t fixed_x[INPUTS] = {384, 512};

    float z = neuron_float(x);
    int32_t fixed_z = neuron_fixed(fixed_x);
    printf("float: z = %.4f, alarm: %s\n", z, z > 0.0f ? "yes" : "no");
    printf("fixed: z = %d / %d = %.4f, alarm: %s\n", fixed_z, ONE, (double)fixed_z / ONE, fixed_z > 0 ? "yes" : "no");
    return 0;
}
