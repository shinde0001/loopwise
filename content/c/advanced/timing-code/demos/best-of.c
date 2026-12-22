#define _POSIX_C_SOURCE 200809L
#include <stdio.h>
#include <time.h>

#define N 200000
#define RUNS 7

static int fees[N];

static double now(void) {
    struct timespec t;
    clock_gettime(CLOCK_MONOTONIC, &t);
    return (double)t.tv_sec + (double)t.tv_nsec / 1e9;
}

static long total(const int *fees, int n) {
    long sum = 0;
    for (int i = 0; i < n; i++) {
        sum += fees[i];
    }
    return sum;
}

int main(void) {
    for (int i = 0; i < N; i++) {
        fees[i] = 2 + i % 50;
    }
    double times[RUNS];
    long first = total(fees, N);
    int same = 1;
    for (int run = 0; run < RUNS; run++) {
        double start = now();
        long sum = total(fees, N);
        times[run] = now() - start;
        if (sum != first) {
            same = 0;
        }
    }
    double best = times[0];
    for (int run = 1; run < RUNS; run++) {
        if (times[run] < best) {
            best = times[run];
        }
    }
    int smallest = 1;
    for (int run = 0; run < RUNS; run++) {
        if (best > times[run]) {
            smallest = 0;
        }
    }
    printf("%d runs, the same answer every time: %s\n", RUNS, same ? "yes" : "no");
    printf("the best run is not larger than any other run: %s\n", smallest ? "yes" : "no");
    return 0;
}
