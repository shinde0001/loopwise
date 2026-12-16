#include <pthread.h>
#include <stdatomic.h>
#include <stdio.h>

#define COUNTERS 4
#define CUSTOMERS 200000

static atomic_int served = 0;

static void *serve(void *arg) {
    (void)arg;
    for (int i = 0; i < CUSTOMERS; i++) {
        atomic_fetch_add(&served, 1);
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
    printf("expected %d, got %d\n", COUNTERS * CUSTOMERS, atomic_load(&served));
    return 0;
}
