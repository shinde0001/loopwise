#include <pthread.h>
#include <stdio.h>

#define THREADS 3

static int total = 0;
static int calls = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

static void *deposit(void *arg) {
    int amount = *(int *)arg;
    for (int i = 0; i < 100; i++) {
        pthread_mutex_lock(&lock);
        total = total + amount;
        calls = calls + 1;
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

int main(void) {
    int amounts[THREADS] = {1, 5, 10};
    pthread_t workers[THREADS];
    for (int i = 0; i < THREADS; i++) {
        pthread_create(&workers[i], NULL, deposit, &amounts[i]);
    }
    for (int i = 0; i < THREADS; i++) {
        pthread_join(workers[i], NULL);
    }
    printf("calls %d, total %d\n", calls, total);
    return 0;
}
