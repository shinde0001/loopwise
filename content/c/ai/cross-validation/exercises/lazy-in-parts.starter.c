#include <math.h>
#include <stdio.h>

int main(void) {
    int n;
    int parts;
    float y[100];
    scanf("%d %d", &n, &parts);
    for (int i = 0; i < n; i++) {
        scanf("%f", &y[i]);
    }
    float mean = 0.0f;
    for (int part = 0; part < parts; part++) {
        float loss = 0.0f;
        // 1. "Train": the mean of the days that are NOT in this part.
        // 2. Test: the mean of the misses, without sign, of the days in this part.
        printf("Part %d: %.2f\n", part, loss);
        mean += loss / parts;
    }
    printf("Mean: %.2f\n", mean);
    return 0;
}
