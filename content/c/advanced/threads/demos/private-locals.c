#include <pthread.h>
#include <stdio.h>

#define THREADS 3

static void *count_up(void *arg) {
    int *slot = arg;
    int mine = 0;
    for (int i = 0; i < 1000; i++) {
        mine = mine + 1;
    }
    *slot = mine;
    return NULL;
}

int main(void) {
    int result[THREADS];
    pthread_t workers[THREADS];
    for (int i = 0; i < THREADS; i++) {
        result[i] = 0;
        pthread_create(&workers[i], NULL, count_up, &result[i]);
    }
    for (int i = 0; i < THREADS; i++) {
        pthread_join(workers[i], NULL);
    }
    printf("%d %d %d\n", result[0], result[1], result[2]);
    return 0;
}
