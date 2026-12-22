#define _POSIX_C_SOURCE 200809L
#include <stdio.h>
#include <time.h>

static double now(void) {
    struct timespec t;
    clock_gettime(CLOCK_MONOTONIC, &t);
    return (double)t.tv_sec + (double)t.tv_nsec / 1e9;
}

int main(void) {
    double wall_start = now();
    clock_t cpu_start = clock();
    struct timespec nap = {0, 200 * 1000 * 1000};
    nanosleep(&nap, NULL);
    double wall = now() - wall_start;
    double cpu = (double)(clock() - cpu_start) / CLOCKS_PER_SEC;
    printf("the program waited at least 0.15 s: %s\n", wall >= 0.15 ? "yes" : "no");
    printf("the processor worked for less than a tenth of that: %s\n", cpu < wall / 10 ? "yes" : "no");
    return 0;
}
