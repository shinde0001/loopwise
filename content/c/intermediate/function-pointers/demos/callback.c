#include <stdio.h>

int smaller(int a, int b) {
    return a < b ? a : b;
}

int larger(int a, int b) {
    return a > b ? a : b;
}

int pick(const int *a, int n, int (*rule)(int, int)) {
    int best = a[0];

    for (int i = 1; i < n; i++) {
        best = rule(best, a[i]);
    }
    return best;
}

int main(void) {
    int amounts[4] = {120, 45, 300, 7};

    printf("%d\n", pick(amounts, 4, smaller));
    printf("%d\n", pick(amounts, 4, larger));
    return 0;
}
