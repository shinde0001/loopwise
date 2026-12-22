#define _POSIX_C_SOURCE 200809L
#include <stdio.h>
#include <time.h>

#define N 100000

static int list[N];

static double now(void) {
    struct timespec t;
    clock_gettime(CLOCK_MONOTONIC, &t);
    return (double)t.tv_sec + (double)t.tv_nsec / 1e9;
}

static int linear(const int *list, int n, int wanted) {
    for (int i = 0; i < n; i++) {
        if (list[i] == wanted) {
            return i;
        }
    }
    return -1;
}

static int binary(const int *list, int n, int wanted) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (list[mid] == wanted) {
            return mid;
        }
        if (list[mid] < wanted) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}

int main(void) {
    for (int i = 0; i < N; i++) {
        list[i] = i * 2;
    }
    long found = 0;
    double start = now();
    for (int k = 0; k < 300; k++) {
        found += linear(list, N, 2 * k + 1);
    }
    double slow = now() - start;
    start = now();
    for (int k = 0; k < 300; k++) {
        found += binary(list, N, 2 * k + 1);
    }
    double quick = now() - start;
    printf("sum of the answers: %ld\n", found);
    printf("300 linear searches took more than 50 times as long as 300 binary searches: %s\n", slow > 50 * quick ? "yes" : "no");
    return 0;
}
