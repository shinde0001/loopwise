#include <stdio.h>

long linear_looks(int n) {
    long steps = 0;
    for (int i = 0; i < n; i++) {
        steps++;
    }
    return steps;
}

long binary_looks(int n) {
    long steps = 0;
    int low = 0;
    int high = n - 1;
    while (low <= high) {
        int middle = low + (high - low) / 2;
        steps++;
        low = middle + 1;
    }
    return steps;
}

long pair_looks(int n) {
    long steps = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            steps++;
        }
    }
    return steps;
}

int main(void) {
    printf("%6s %8s %8s %12s\n", "n", "linear", "binary", "all pairs");
    for (int n = 100; n <= 1600; n = n * 2) {
        printf("%6d %8ld %8ld %12ld\n", n, linear_looks(n), binary_looks(n), pair_looks(n));
    }
    return 0;
}
