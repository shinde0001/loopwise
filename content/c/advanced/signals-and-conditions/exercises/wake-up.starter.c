#include <pthread.h>
#include <stdio.h>

int ready = 0;
int number = 0;
pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
pthread_cond_t changed = PTHREAD_COND_INITIALIZER;

static void *worker(void *arg) {
    (void)arg;
    /* TODO: under the lock, sleep until `ready` is true (use pthread_cond_wait in a loop),
       copy `number`, unlock, and print "Worker got N" and "Doubled: 2N". */
    return NULL;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) {
        return 1;
    }
    pthread_t t;
    if (pthread_create(&t, NULL, worker, NULL) != 0) {
        return 1;
    }
    /* TODO: under the lock, publish n in `number`, set `ready`, and wake the worker. */
    (void)n;
    pthread_join(t, NULL);
    return 0;
}
