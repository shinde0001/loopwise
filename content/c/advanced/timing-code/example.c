#define _POSIX_C_SOURCE 200809L
#include <stdio.h>
#include <string.h>
#include <time.h>

#define N 3000

static double now(void) {
    struct timespec t;
    clock_gettime(CLOCK_MONOTONIC, &t);
    return (double)t.tv_sec + (double)t.tv_nsec / 1e9;
}

static int repeat_by_pairs(const int *ids, int n) {
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (ids[i] == ids[j]) {
                return 1;
            }
        }
    }
    return 0;
}

static int repeat_by_marks(const int *ids, int n) {
    char seen[20000];
    memset(seen, 0, sizeof seen);
    for (int i = 0; i < n; i++) {
        if (seen[ids[i]]) {
            return 1;
        }
        seen[ids[i]] = 1;
    }
    return 0;
}

int main(void) {
    int ids[N];
    for (int i = 0; i < N; i++) {
        ids[i] = (i * 7) % 20000;
    }
    double start = now();
    int a = repeat_by_pairs(ids, N);
    double pairs = now() - start;
    double best = 1e9;
    int b = 0;
    for (int run = 0; run < 5; run++) {
        start = now();
        b = repeat_by_marks(ids, N);
        double took = now() - start;
        if (took < best) {
            best = took;
        }
    }
    printf("same answer: %s\n", a == b ? "yes" : "no");
    printf("pairs method is more than 20 times slower: %s\n", pairs > 20 * best ? "yes" : "no");
    return 0;
}
