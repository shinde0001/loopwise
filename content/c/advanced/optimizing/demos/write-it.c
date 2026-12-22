#define _POSIX_C_SOURCE 200809L
#include <stdio.h>
#include <time.h>

#define ACCOUNTS 1000
#define PAYMENTS 20000

static int ids[PAYMENTS];
static int slow_count[ACCOUNTS];
static int fast_count[ACCOUNTS];

static double now(void) {
    struct timespec t;
    clock_gettime(CLOCK_MONOTONIC, &t);
    return (double)t.tv_sec + (double)t.tv_nsec / 1e9;
}

/* For each account, read all the payments. */
static long count_slow(void) {
    long steps = 0;
    for (int a = 0; a < ACCOUNTS; a++) {
        for (int p = 0; p < PAYMENTS; p++) {
            steps++;
            if (ids[p] == 1000 + a * 3) {
                slow_count[a]++;
            }
        }
    }
    return steps;
}

/* Read all the payments once. */
static long count_fast(void) {
    long steps = 0;
    for (int p = 0; p < PAYMENTS; p++) {
        steps++;
        fast_count[(ids[p] - 1000) / 3]++;
    }
    return steps;
}

int main(void) {
    unsigned seed = 12345;
    for (int p = 0; p < PAYMENTS; p++) {
        seed = seed * 1103515245u + 12345u;
        ids[p] = 1000 + (int)((seed >> 16) % ACCOUNTS) * 3;
    }
    double start = now();
    long slow_steps = count_slow();
    double slow_time = now() - start;
    start = now();
    long fast_steps = count_fast();
    double fast_time = now() - start;

    int same = 1;
    for (int a = 0; a < ACCOUNTS; a++) {
        if (slow_count[a] != fast_count[a]) {
            same = 0;
        }
    }
    printf("slow version: %ld steps\n", slow_steps);
    printf("fast version: %ld steps\n", fast_steps);
    printf("same counts: %s\n", same ? "yes" : "no");
    printf("the fast version is more than 20 times faster: %s\n", slow_time > 20 * fast_time ? "yes" : "no");
    return 0;
}
