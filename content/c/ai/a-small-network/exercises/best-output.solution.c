#include <stdio.h>

#define OUTPUTS 3

int best_output(const float p[]) {
    int best = 0;
    for (int i = 1; i < OUTPUTS; i++) {
        if (p[i] > p[best]) best = i;
    }
    return best;
}

int main(void) {
    const int labels[OUTPUTS] = {0, 1, 7};
    float p[OUTPUTS];
    for (int i = 0; i < OUTPUTS; i++) {
        if (scanf("%f", &p[i]) != 1) return 1;
    }
    printf("it is a %d\n", labels[best_output(p)]);
    return 0;
}
