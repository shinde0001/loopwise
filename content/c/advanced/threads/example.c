#include <pthread.h>
#include <stdio.h>

#define WORKERS 4
#define PER_WORKER 3

typedef struct {
    const int *items;
    int count;
    int sum;
} Job;

static void *add_up(void *arg) {
    Job *job = arg;
    int sum = 0;
    for (int i = 0; i < job->count; i++) {
        sum = sum + job->items[i];
    }
    job->sum = sum;
    return NULL;
}

int main(void) {
    int takings[WORKERS * PER_WORKER] = {10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120};
    Job jobs[WORKERS];
    pthread_t workers[WORKERS];
    for (int i = 0; i < WORKERS; i++) {
        jobs[i].items = takings + i * PER_WORKER;
        jobs[i].count = PER_WORKER;
        jobs[i].sum = 0;
        int err = pthread_create(&workers[i], NULL, add_up, &jobs[i]);
        if (err != 0) {
            fprintf(stderr, "pthread_create failed with %d\n", err);
            return 1;
        }
    }
    int total = 0;
    for (int i = 0; i < WORKERS; i++) {
        pthread_join(workers[i], NULL);
        printf("worker %d: %d\n", i, jobs[i].sum);
        total = total + jobs[i].sum;
    }
    printf("total %d\n", total);
    return 0;
}
