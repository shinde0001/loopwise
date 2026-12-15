#include <stdio.h>

int total(const int *from, const int *end) {
    int sum = 0;

    while (from < end) {
        sum = sum + *from;
        from++;
    }
    return sum;
}

int main(void) {
    const int limits[4] = {200, 500, 1000, 250};
    int n = 0;

    scanf("%d", &n);
    if (n < 0 || n > 4) {
        n = 4;
    }
    printf("The first %d limits add up to %d\n", n, total(limits, limits + n));
    return 0;
}
