#include <stdio.h>
#include <math.h>

static float sigmoid(float z) { return 1.0f / (1.0f + expf(-z)); }

int main(void) {
    const float weights[2] = {0.5f, 0.5f};
    const float raw[2][2]    = {{28.0f, 1000.0f}, {60.0f, 3000.0f}};
    const float scaled[2][2] = {{-1.0f, -1.0f}, {15.0f, 1.0f}};
    for (int i = 0; i < 2; i++) {
        float z_raw = weights[0] * raw[i][0] + weights[1] * raw[i][1];
        float z = weights[0] * scaled[i][0] + weights[1] * scaled[i][1];
        printf("raw z %.0f -> %.3f   scaled z %.0f -> %.3f\n",
               z_raw, sigmoid(z_raw), z, sigmoid(z));
    }
    return 0;
}
