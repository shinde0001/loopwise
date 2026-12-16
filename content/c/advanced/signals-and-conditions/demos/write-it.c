#include <pthread.h>
#include <stdio.h>

static int slot = 0;
static int full = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
static pthread_cond_t changed = PTHREAD_COND_INITIALIZER;

static void *producer(void *arg) {
    (void)arg;
    for (int n = 1; n <= 5; n++) {
        pthread_mutex_lock(&lock);
        while (full) {
            pthread_cond_wait(&changed, &lock);
        }
        slot = n;
        full = 1;
        pthread_cond_broadcast(&changed);
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

static void *consumer(void *arg) {
    int *sum = arg;
    for (int i = 0; i < 5; i++) {
        pthread_mutex_lock(&lock);
        while (!full) {
            pthread_cond_wait(&changed, &lock);
        }
        *sum = *sum + slot;
        full = 0;
        pthread_cond_broadcast(&changed);
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

int main(void) {
    int sum = 0;
    pthread_t a;
    pthread_t b;
    pthread_create(&a, NULL, producer, NULL);
    pthread_create(&b, NULL, consumer, &sum);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("sum %d\n", sum);
    return 0;
}
