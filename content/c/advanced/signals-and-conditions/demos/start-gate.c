#include <pthread.h>
#include <stdio.h>

#define WORKERS 3

static int open_gate = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
static pthread_cond_t gate_changed = PTHREAD_COND_INITIALIZER;

static void *worker(void *arg) {
    int *started = arg;
    pthread_mutex_lock(&lock);
    while (!open_gate) {
        pthread_cond_wait(&gate_changed, &lock);
    }
    pthread_mutex_unlock(&lock);
    *started = 1;
    return NULL;
}

int main(void) {
    int started[WORKERS] = {0, 0, 0};
    pthread_t t[WORKERS];
    for (int i = 0; i < WORKERS; i++) {
        pthread_create(&t[i], NULL, worker, &started[i]);
    }
    pthread_mutex_lock(&lock);
    open_gate = 1;
    pthread_cond_broadcast(&gate_changed);
    pthread_mutex_unlock(&lock);
    int total = 0;
    for (int i = 0; i < WORKERS; i++) {
        pthread_join(t[i], NULL);
        total = total + started[i];
    }
    printf("workers started: %d\n", total);
    return 0;
}
