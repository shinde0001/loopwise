#include <pthread.h>
#include <stdio.h>

static int notes = 0;
static int paid = 0;
static int refused = 0;
static int tries = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

static void *withdraw(void *arg) {
    (void)arg;
    for (int i = 0; i < tries; i++) {
        pthread_mutex_lock(&lock);
        if (notes > 0) {
            notes = notes - 1;
            paid = paid + 1;
        } else {
            refused = refused + 1;
        }
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

int main(void) {
    int k;
    if (scanf("%d %d %d", &notes, &k, &tries) != 3 || notes < 0 || k < 1 || k > 8 || tries < 0 || tries > 10000) {
        return 1;
    }
    pthread_t counters[8];
    for (int i = 0; i < k; i++) {
        if (pthread_create(&counters[i], NULL, withdraw, NULL) != 0) {
            return 1;
        }
    }
    for (int i = 0; i < k; i++) {
        pthread_join(counters[i], NULL);
    }
    printf("Paid: %d\nRefused: %d\nNotes left: %d\n", paid, refused, notes);
    return 0;
}
