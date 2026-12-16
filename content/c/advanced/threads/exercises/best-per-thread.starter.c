#include <pthread.h>
#include <stdio.h>
#include <stdlib.h>

#define MAX_ITEMS 50
#define MAX_THREADS 8

typedef struct {
    const int *items;
    int count;
} Part;

static void *largest(void *arg) {
    Part *part = arg;
    /* TODO: if the part is empty, return NULL. Otherwise find the largest item,
       put it in a block from malloc, and return the address of this block. */
    (void)part;
    return NULL;
}

int main(void) {
    int n;
    int t;
    int values[MAX_ITEMS];
    if (scanf("%d %d", &n, &t) != 2 || n < 1 || n > MAX_ITEMS || t < 1 || t > MAX_THREADS) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &values[i]) != 1) {
            return 1;
        }
    }
    Part parts[MAX_THREADS];
    pthread_t workers[MAX_THREADS];
    /* TODO: split the items as before (the first n % t threads get one more) and start the threads.
       Join each one WITH a place for its return value. Print "Thread 0: 9", or "Thread 4: none" for an empty part,
       free every block, and at the end print "Largest: 9" (the largest of all). */
    (void)parts;
    (void)workers;
    (void)largest;
    return 0;
}
