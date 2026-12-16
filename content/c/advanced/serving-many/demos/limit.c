#include <stdio.h>
#include <string.h>
#include <errno.h>
#include <unistd.h>
#include <pthread.h>
#include <arpa/inet.h>
#include <sys/socket.h>

static void *wait_a_little(void *arg) {
    (void)arg;
    sleep(1);
    return NULL;
}

int main(void) {
    pthread_t threads[40];
    int made = 0;
    int reason = 0;
    for (int i = 0; i < 40; i++) {
        reason = pthread_create(&threads[i], NULL, wait_a_little, NULL);
        if (reason != 0) {
            break;
        }
        made++;
    }
    printf("all 40 threads were made: %s\n", made == 40 ? "yes" : "no");
    if (made < 40) {
        printf("pthread_create said: %s\n", strerror(reason));
    }
    for (int i = 0; i < made; i++) {
        pthread_join(threads[i], NULL);
    }
    return 0;
}
