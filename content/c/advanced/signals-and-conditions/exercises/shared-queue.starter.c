#include <pthread.h>
#include <stdio.h>

#define SIZE 4
#define MAX_ITEMS 50

int queue[SIZE];
int head = 0;
int count = 0;
int values[MAX_ITEMS];
int n = 0;
pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
pthread_cond_t not_empty = PTHREAD_COND_INITIALIZER;
pthread_cond_t not_full = PTHREAD_COND_INITIALIZER;

typedef struct {
    long sum;
    int largest;
} Result;

static void *producer(void *arg) {
    (void)arg;
    /* TODO: for each of the n values: lock, wait while the queue is full (count == SIZE),
       put the value at the end of the ring, count it, tell the consumer, unlock. */
    return NULL;
}

static void *consumer(void *arg) {
    Result *result = arg;
    /* TODO: n times: lock, wait while the queue is empty, take the value from the head,
       tell the producer, unlock. Add it to result->sum and keep the largest in result->largest. */
    (void)result;
    return NULL;
}

int main(void) {
    if (scanf("%d", &n) != 1 || n < 1 || n > MAX_ITEMS) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &values[i]) != 1) {
            return 1;
        }
    }
    Result result = {0, 0};
    pthread_t p;
    pthread_t c;
    pthread_create(&p, NULL, producer, NULL);
    pthread_create(&c, NULL, consumer, &result);
    pthread_join(p, NULL);
    pthread_join(c, NULL);
    printf("Sum: %ld\nLargest: %d\n", result.sum, result.largest);
    return 0;
}
