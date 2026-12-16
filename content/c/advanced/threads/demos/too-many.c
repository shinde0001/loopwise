#include <pthread.h>
#include <stdio.h>
#include <unistd.h>

#define MAX 40

static int gate[2];

static void *wait_at_gate(void *arg) {
    (void)arg;
    char c;
    read(gate[0], &c, 1);
    return NULL;
}

int main(void) {
    pthread_t workers[MAX];
    int started = 0;
    int refused = 0;
    pipe(gate);
    for (int i = 0; i < MAX; i++) {
        int err = pthread_create(&workers[i], NULL, wait_at_gate, NULL);
        if (err != 0) {
            refused = 1;
            break;
        }
        started++;
    }
    close(gate[1]);
    for (int i = 0; i < started; i++) {
        pthread_join(workers[i], NULL);
    }
    printf("pthread_create was refused: %d\n", refused);
    printf("at least ten threads started: %d\n", started >= 10);
    return 0;
}
