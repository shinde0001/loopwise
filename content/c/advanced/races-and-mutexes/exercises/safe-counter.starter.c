#include <pthread.h>
#include <stdio.h>

static long served = 0;
static int per_thread = 0;

static void *serve(void *arg) {
    (void)arg;
    for (int i = 0; i < per_thread; i++) {
        served = served + 1; /* TODO: protect this line with a mutex */
    }
    return NULL;
}

int main(void) {
    int k;
    if (scanf("%d %d", &k, &per_thread) != 2 || k < 1 || k > 8 || per_thread < 0 || per_thread > 100000) {
        return 1;
    }
    pthread_t counters[8];
    /* TODO: start k threads that run serve, and join them. */
    (void)counters;
    (void)serve;
    printf("Served: %ld\n", served);
    return 0;
}
