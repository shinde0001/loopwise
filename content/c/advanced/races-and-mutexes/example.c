#include <pthread.h>
#include <stdio.h>

#define COUNTERS 4
#define CUSTOMERS 1000

static int served = 0;
static pthread_mutex_t served_lock = PTHREAD_MUTEX_INITIALIZER;

static void *serve(void *arg) {
    (void)arg;
    for (int i = 0; i < CUSTOMERS; i++) {
        pthread_mutex_lock(&served_lock);
        served = served + 1;
        pthread_mutex_unlock(&served_lock);
    }
    return NULL;
}

int main(void) {
    pthread_t counters[COUNTERS];
    for (int i = 0; i < COUNTERS; i++) {
        pthread_create(&counters[i], NULL, serve, NULL);
    }
    for (int i = 0; i < COUNTERS; i++) {
        pthread_join(counters[i], NULL);
    }
    printf("served %d\n", served);
    return 0;
}
