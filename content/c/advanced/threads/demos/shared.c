#include <pthread.h>
#include <stdio.h>

static int balance = 100;

static void *bonus(void *arg) {
    (void)arg;
    balance = balance + 50;
    return NULL;
}

int main(void) {
    pthread_t worker;
    pthread_create(&worker, NULL, bonus, NULL);
    pthread_join(worker, NULL);
    printf("main sees %d\n", balance);
    return 0;
}
