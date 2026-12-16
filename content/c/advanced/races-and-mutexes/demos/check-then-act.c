#include <pthread.h>
#include <stdio.h>

#define THREADS 4
#define TRIES 50

static int balance = 100;
static int paid = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

static void *withdraw_one(void *arg) {
    (void)arg;
    for (int i = 0; i < TRIES; i++) {
        pthread_mutex_lock(&lock);
        if (balance > 0) {
            balance = balance - 1;
            paid = paid + 1;
        }
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

int main(void) {
    pthread_t workers[THREADS];
    for (int i = 0; i < THREADS; i++) {
        pthread_create(&workers[i], NULL, withdraw_one, NULL);
    }
    for (int i = 0; i < THREADS; i++) {
        pthread_join(workers[i], NULL);
    }
    printf("paid %d, balance %d\n", paid, balance);
    return 0;
}
