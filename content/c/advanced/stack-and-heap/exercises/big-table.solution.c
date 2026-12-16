#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 1 || n > 4000000) {
        return 1;
    }
    int *values = malloc(n * sizeof *values);
    if (values == NULL) {
        return 1;
    }
    long long total = 0;
    for (int i = 0; i < n; i++) {
        values[i] = i % 10;
    }
    for (int i = 0; i < n; i++) {
        total += values[i];
    }
    printf("%lld\n", total);
    free(values);
    return 0;
}
