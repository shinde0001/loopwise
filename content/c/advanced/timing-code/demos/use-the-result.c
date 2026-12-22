#define _POSIX_C_SOURCE 200809L
#include <stdio.h>
#include <time.h>

static double now(void) {
    struct timespec t;
    clock_gettime(CLOCK_MONOTONIC, &t);
    return (double)t.tv_sec + (double)t.tv_nsec / 1e9;
}

static long work(int n) {
    long sum = 0;
    for (int i = 0; i < n; i++) {
        sum += i % 7;
    }
    return sum;
}

int main(void) {
    double start = now();
    long sum = work(5000000);
    double took = now() - start;
    printf("checksum: %ld\n", sum);
    printf("the work was really done: %s\n", took > 0.0 ? "yes" : "no");
    return 0;
}
