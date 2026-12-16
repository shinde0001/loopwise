#include <pthread.h>
#include <stdio.h>

static int notes = 0;
static int paid = 0;
static int refused = 0;
static int tries = 0;

static void *withdraw(void *arg) {
    (void)arg;
    /* TODO: try `tries` times to take one note. If there is one left, take it and count it as paid.
       Otherwise count a refusal. Checking and taking must be one protected step. */
    return NULL;
}

int main(void) {
    int k;
    if (scanf("%d %d %d", &notes, &k, &tries) != 3 || notes < 0 || k < 1 || k > 8 || tries < 0 || tries > 10000) {
        return 1;
    }
    pthread_t counters[8];
    /* TODO: start k threads that run withdraw, and join them. */
    (void)counters;
    (void)withdraw;
    printf("Paid: %d\nRefused: %d\nNotes left: %d\n", paid, refused, notes);
    return 0;
}
