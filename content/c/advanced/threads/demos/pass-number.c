#include <pthread.h>
#include <stdio.h>

#define THREADS 4

typedef struct {
    int number;
    int square;
} Task;

static void *work(void *arg) {
    Task *task = arg;
    task->square = task->number * task->number;
    return NULL;
}

int main(void) {
    Task tasks[THREADS];
    pthread_t workers[THREADS];
    for (int i = 0; i < THREADS; i++) {
        tasks[i].number = i + 1;
        pthread_create(&workers[i], NULL, work, &tasks[i]);
    }
    for (int i = 0; i < THREADS; i++) {
        pthread_join(workers[i], NULL);
        printf("%d squared is %d\n", tasks[i].number, tasks[i].square);
    }
    return 0;
}
