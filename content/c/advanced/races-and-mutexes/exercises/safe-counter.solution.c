#include <pthread.h>
#include <stdio.h>

static long served = 0;
static pthread_mutex_t served_lock = PTHREAD_MUTEX_INITIALIZER;
static int per_thread = 0;

static void *serve(void *arg) {
    (void)arg;
    for (int i = 0; i < per_thread; i++) {
        pthread_mutex_lock(&served_lock);
        served = served + 1;
        pthread_mutex_unlock(&served_lock);
    }
    return NULL;
}

int main(void) {
    int k;
    if (scanf("%d %d", &k, &per_thread) != 2 || k < 1 || k > 8 || per_thread < 0 || per_thread > 100000) {
        return 1;
    }
    pthread_t counters[8];
    for (int i = 0; i < k; i++) {
        if (pthread_create(&counters[i], NULL, serve, NULL) != 0) {
            return 1;
        }
    }
    for (int i = 0; i < k; i++) {
        pthread_join(counters[i], NULL);
    }
    printf("Served: %ld\n", served);
    return 0;
}
