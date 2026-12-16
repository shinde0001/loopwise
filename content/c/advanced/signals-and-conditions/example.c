#include <pthread.h>
#include <stdio.h>

#define SIZE 3
#define CUSTOMERS 10

static int queue[SIZE];
static int head = 0;
static int count = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
static pthread_cond_t not_empty = PTHREAD_COND_INITIALIZER;
static pthread_cond_t not_full = PTHREAD_COND_INITIALIZER;

static void *entrance(void *arg) {
    (void)arg;
    for (int number = 1; number <= CUSTOMERS; number++) {
        pthread_mutex_lock(&lock);
        while (count == SIZE) {
            pthread_cond_wait(&not_full, &lock);
        }
        queue[(head + count) % SIZE] = number;
        count++;
        pthread_cond_signal(&not_empty);
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

static void *counter(void *arg) {
    int *sum = arg;
    for (int i = 0; i < CUSTOMERS; i++) {
        pthread_mutex_lock(&lock);
        while (count == 0) {
            pthread_cond_wait(&not_empty, &lock);
        }
        int number = queue[head];
        head = (head + 1) % SIZE;
        count--;
        pthread_cond_signal(&not_full);
        pthread_mutex_unlock(&lock);
        *sum = *sum + number;
    }
    return NULL;
}

int main(void) {
    int sum = 0;
    pthread_t a;
    pthread_t b;
    pthread_create(&a, NULL, entrance, NULL);
    pthread_create(&b, NULL, counter, &sum);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("served %d customers, numbers add up to %d\n", CUSTOMERS, sum);
    return 0;
}
