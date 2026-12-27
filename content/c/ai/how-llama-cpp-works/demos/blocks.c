#include <math.h>
#include <stdio.h>

enum { ALL = 8, HALF = 4, LARGEST = 7 };

static const float weights[ALL] = {0.10f, -0.21f, 0.35f, 0.30f, 2.80f, -1.24f, 0.90f, 2.04f};

float scale_of(int from, int to) {
    float biggest = 0.0f;
    for (int i = from; i < to; i++) {
        biggest = fmaxf(biggest, fabsf(weights[i]));
    }
    return biggest / LARGEST;
}

void show(const char *title, float scale) {
    printf("%s (step %.2f):", title, scale);
    for (int i = 0; i < HALF; i++) {
        printf(" %5.2f", roundf(weights[i] / scale) * scale);
    }
    printf("\n");
}

int main(void) {
    printf("the first four weights:       0.10 -0.21  0.35  0.30\n");
    show("one scale for all 8", scale_of(0, ALL));
    show("their own scale    ", scale_of(0, HALF));
    return 0;
}
