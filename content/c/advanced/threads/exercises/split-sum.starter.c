#include <pthread.h>
#include <stdio.h>

#define MAX_ITEMS 50
#define MAX_THREADS 8

typedef struct {
    const int *items;
    int count;
    long sum;
} Part;

static void *add_up(void *arg) {
    Part *part = arg;
    long sum = 0;
    for (int i = 0; i < part->count; i++) {
        sum = sum + part->items[i];
    }
    part->sum = sum;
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
    /* TODO: split the n items between t threads. Every item must belong to exactly one thread.
       The first n % t threads get one item more than the others.
       Start the threads, then join them in order and print "Thread 0: 12" and so on, then "Total: 40". */
    (void)add_up;
    (void)parts;
    (void)workers;
    return 0;
}
