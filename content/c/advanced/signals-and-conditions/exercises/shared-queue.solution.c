#include <pthread.h>
#include <stdio.h>

#define SIZE 4
#define MAX_ITEMS 50

static int queue[SIZE];
static int head = 0;
static int count = 0;
static int values[MAX_ITEMS];
static int n = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
static pthread_cond_t not_empty = PTHREAD_COND_INITIALIZER;
static pthread_cond_t not_full = PTHREAD_COND_INITIALIZER;

typedef struct {
    long sum;
    int largest;
} Result;

static void *producer(void *arg) {
    (void)arg;
    for (int i = 0; i < n; i++) {
        pthread_mutex_lock(&lock);
        while (count == SIZE) {
            pthread_cond_wait(&not_full, &lock);
        }
        queue[(head + count) % SIZE] = values[i];
        count++;
        pthread_cond_signal(&not_empty);
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

static void *consumer(void *arg) {
    Result *result = arg;
    for (int i = 0; i < n; i++) {
        pthread_mutex_lock(&lock);
        while (count == 0) {
            pthread_cond_wait(&not_empty, &lock);
        }
        int value = queue[head];
        head = (head + 1) % SIZE;
        count--;
        pthread_cond_signal(&not_full);
        pthread_mutex_unlock(&lock);
        result->sum = result->sum + value;
        if (i == 0 || value > result->largest) {
            result->largest = value;
        }
    }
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
