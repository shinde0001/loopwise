#include <stdio.h>
#include <math.h>

void show(const char *name, const float *v, int n) {
    float mean = 0, sum = 0;
    for (int i = 0; i < n; i++) {
        mean += v[i] / n;
    }
    for (int i = 0; i < n; i++) {
        sum += (v[i] - mean) * (v[i] - mean);
    }
    printf("%s mean %.0f, spread %.0f\n", name, mean, sqrtf(sum / n));
}

int main(void) {
    const float training[] = {240, 260, 240, 260};
    const float now[] = {100, 400, 100, 400};
    show("training:", training, 4);
    show("now:     ", now, 4);
    return 0;
}
