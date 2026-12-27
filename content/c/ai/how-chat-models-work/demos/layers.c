#include <math.h>
#include <stdio.h>

enum { TOKENS = 3, NUMBERS = 2 };

void layer(float now[TOKENS][NUMBERS]) {
    float after[TOKENS][NUMBERS] = {{0}};
    for (int t = 0; t < TOKENS; t++) {
        float share[TOKENS];
        float total = 0.0f;
        for (int i = 0; i <= t; i++) {
            share[i] = expf(now[t][0] * now[i][0] + now[t][1] * now[i][1]);
            total += share[i];
        }
        for (int i = 0; i <= t; i++) {
            after[t][0] += share[i] / total * now[i][0];
            after[t][1] += share[i] / total * now[i][1];
        }
    }
    for (int t = 0; t < TOKENS; t++) {
        now[t][0] = after[t][0];
        now[t][1] = after[t][1];
    }
}

int main(void) {
    const char *words[TOKENS] = {"river", "bank", "there"};
    float now[TOKENS][NUMBERS] = {{2, 0}, {1, 1}, {0, 0.5f}};
    for (int l = 0; l <= 3; l++) {
        printf("after layer %d:", l);
        for (int t = 0; t < TOKENS; t++) {
            printf("  %s (%.2f, %.2f)", words[t], now[t][0], now[t][1]);
        }
        printf("\n");
        layer(now);
    }
    return 0;
}
