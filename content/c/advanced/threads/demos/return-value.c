#include <pthread.h>
#include <stdio.h>
#include <stdlib.h>

static void *calculate(void *arg) {
    int fee = *(int *)arg / 100;
    int *answer = malloc(sizeof *answer);
    if (answer == NULL) {
        return NULL;
    }
    *answer = fee;
    return answer;
}

int main(void) {
    int amount = 4200;
    pthread_t worker;
    pthread_create(&worker, NULL, calculate, &amount);
    void *back = NULL;
    pthread_join(worker, &back);
    int *fee = back;
    if (fee != NULL) {
        printf("fee: %d\n", *fee);
        free(fee);
    }
    return 0;
}
