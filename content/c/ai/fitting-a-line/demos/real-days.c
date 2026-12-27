#include <stdio.h>

static const float x[4] = {1.0f, 2.0f, 3.0f, 4.0f};
static const float y[4] = {3.0f, 6.0f, 7.0f, 9.0f};

void show_misses(const char *name, float weight, float bias) {
    printf("%s:", name);
    for (int i = 0; i < 4; i++) {
        printf(" %+.1f", weight * x[i] + bias - y[i]);
    }
    printf("\n");
}

int main(void) {
    show_misses("weight 2.0, bias 1.0", 2.0f, 1.0f);
    show_misses("weight 1.9, bias 1.5", 1.9f, 1.5f);
    return 0;
}
