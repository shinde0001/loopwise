#include <stdio.h>

int main(void) {
    float big, small;
    int n;
    if (scanf("%f %f %d", &big, &small, &n) != 3) return 1;
    float total = 0.0f;
    for (int i = 0; i < n; i++) {
        total += small;
    }
    total += big;
    printf("%.1f\n", total);
    return 0;
}
