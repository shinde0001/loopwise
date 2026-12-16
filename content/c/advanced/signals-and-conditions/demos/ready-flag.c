#include <pthread.h>
#include <stdio.h>

static int ready = 0;
static int value = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
static pthread_cond_t changed = PTHREAD_COND_INITIALIZER;

static void *worker(void *arg) {
    int *seen = arg;
    pthread_mutex_lock(&lock);
    while (!ready) {
        pthread_cond_wait(&changed, &lock);
    }
    *seen = value;
    pthread_mutex_unlock(&lock);
    return NULL;
}

int main(void) {
    int seen = 0;
    pthread_t t;
    pthread_create(&t, NULL, worker, &seen);
    pthread_mutex_lock(&lock);
    value = 42;
    ready = 1;
    pthread_cond_signal(&changed);
    pthread_mutex_unlock(&lock);
    pthread_join(t, NULL);
    printf("worker got %d\n", seen);
    return 0;
}
