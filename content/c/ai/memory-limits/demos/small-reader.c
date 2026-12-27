#include <math.h>
#include <stdint.h>
#include <stdio.h>

enum { INPUTS = 25, HIDDEN = 2, OUTPUTS = 3 };

static const int8_t hidden_weights[HIDDEN][INPUTS] = {
    {-1, 0, 0, 0, -1, 1, 0, 0, 0, 0, 1, 0, 0, -1, 1, 1, 0, -1, 0, 1, 0, 1, 0, 1, 0},
    {-1, -1, 0, -1, -1, 0, 1, 1, 0, -1, 0, 0, 1, -1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0},
};
static const int8_t hidden_bias[HIDDEN] = {-3, 0};
static const int8_t output_weights[OUTPUTS][HIDDEN] = {{7, -2}, {-1, 7}, {-6, -6}};
static const int8_t output_bias[OUTPUTS] = {-3, -4, 3};

int main(void) {
    const char *pictures[3] = {".###." "#...#" "#...#" "#...#" ".###.",
                               "..#.." ".##.." "..#.." "..#.." ".###.",
                               "#####" "....#" "...#." "..#.." "..#.."};
    const int labels[OUTPUTS] = {0, 1, 7};
    for (int n = 0; n < 3; n++) {
        float hidden[HIDDEN];
        for (int i = 0; i < HIDDEN; i++) {
            int z = hidden_bias[i];
            for (int j = 0; j < INPUTS; j++) {
                z += pictures[n][j] == '#' ? hidden_weights[i][j] : 0;
            }
            hidden[i] = 1.0f / (1.0f + expf((float)-z));
        }
        int best = 0;
        float best_z = -1000.0f;
        for (int i = 0; i < OUTPUTS; i++) {
            float z = output_bias[i];
            for (int j = 0; j < HIDDEN; j++) {
                z += output_weights[i][j] * hidden[j];
            }
            if (z > best_z) {
                best_z = z;
                best = i;
            }
        }
        printf("it is a %d\n", labels[best]);
    }
    printf("%zu bytes\n", sizeof hidden_weights + sizeof hidden_bias + sizeof output_weights + sizeof output_bias);
    return 0;
}
