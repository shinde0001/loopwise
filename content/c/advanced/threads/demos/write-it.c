#include <pthread.h>
#include <stdio.h>

#define BRANCHES 3
#define DAYS 4

typedef struct {
    const int *takings;
    int total;
} Branch;

static void *add_days(void *arg) {
    Branch *branch = arg;
    for (int d = 0; d < DAYS; d++) {
        branch->total = branch->total + branch->takings[d];
    }
    return NULL;
}

int main(void) {
    int takings[BRANCHES][DAYS] = {{10, 20, 30, 40}, {5, 5, 5, 5}, {100, 0, 50, 25}};
    Branch branches[BRANCHES];
    pthread_t workers[BRANCHES];
    for (int b = 0; b < BRANCHES; b++) {
        branches[b].takings = takings[b];
        branches[b].total = 0;
        pthread_create(&workers[b], NULL, add_days, &branches[b]);
    }
    for (int b = 0; b < BRANCHES; b++) {
        pthread_join(workers[b], NULL);
        printf("branch %d: %d\n", b, branches[b].total);
    }
    return 0;
}
