#include <math.h>
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    float sum = 0.0f;
    for (int i = 0; i < n; i++) {
        float p;
        float y;
        scanf("%f %f", &p, &y);
        sum += fabsf(p - y);
    }
    printf("MAE: %.2f boxes\n", sum / n);
    return 0;
}
