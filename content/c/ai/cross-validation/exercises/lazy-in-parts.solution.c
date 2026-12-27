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
        float sum = 0.0f;
        int trained = 0;
        for (int i = 0; i < n; i++) {
            if (i % parts != part) {
                sum += y[i];
                trained++;
            }
        }
        float p = sum / trained;
        float misses = 0.0f;
        int tested = 0;
        for (int i = 0; i < n; i++) {
            if (i % parts == part) {
                misses += fabsf(p - y[i]);
                tested++;
            }
        }
        float loss = misses / tested;
        printf("Part %d: %.2f\n", part, loss);
        mean += loss / parts;
    }
    printf("Mean: %.2f\n", mean);
    return 0;
}
