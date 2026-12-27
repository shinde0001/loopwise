#include <math.h>
#include <stdint.h>
#include <stdio.h>

enum { WORDS = 5, NUMBERS = 3, END = 4 };

static const char *const words[WORDS] = {"the", "machine", "counts", "notes", "."};
static const float lists[WORDS][NUMBERS] = {{1, 0, 0}, {0, 1, 0}, {0, 0, 1}, {-1, -1, 0}, {0, 0, 0}};
static const float weights[WORDS][NUMBERS] = {
    {-0.52f, -0.48f, -0.61f},
    {1.27f, -0.35f, -0.28f},
    {-0.31f, 1.12f, -0.22f},
    {0.18f, -0.09f, 0.94f},
    {-0.88f, -0.79f, -0.43f},
};

float quantize(int8_t small[WORDS][NUMBERS]) {
    float biggest = 0.0f;
    for (int j = 0; j < WORDS; j++) {
        for (int k = 0; k < NUMBERS; k++) {
            biggest = fmaxf(biggest, fabsf(weights[j][k]));
        }
    }
    float scale = biggest / 127.0f;
    for (int j = 0; j < WORDS; j++) {
        for (int k = 0; k < NUMBERS; k++) {
            small[j][k] = (int8_t)roundf(weights[j][k] / scale);
        }
    }
    return scale;
}

int next_token(int8_t small[WORDS][NUMBERS], float scale, int token) {
    int best = 0;
    float best_score = -1000.0f;
    for (int j = 0; j < WORDS; j++) {
        float sum = 0.0f;
        for (int k = 0; k < NUMBERS; k++) {
            sum += small[j][k] * lists[token][k];
        }
        float score = sum * scale;
        if (score > best_score) {
            best_score = score;
            best = j;
        }
    }
    return best;
}

int main(void) {
    int8_t small[WORDS][NUMBERS];
    float scale = quantize(small);
    printf("%zu bytes became %zu bytes and one scale\n", sizeof weights, sizeof small);

    int token = 0;
    printf("%s", words[token]);
    for (int step = 0; step < 10 && token != END; step++) {
        token = next_token(small, scale, token);
        printf(" %s", words[token]);
    }
    printf("\n");
    return 0;
}
