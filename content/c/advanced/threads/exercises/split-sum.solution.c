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
    int at = 0;
    for (int i = 0; i < t; i++) {
        parts[i].items = values + at;
        parts[i].count = n / t + (i < n % t ? 1 : 0);
        parts[i].sum = 0;
        at = at + parts[i].count;
        if (pthread_create(&workers[i], NULL, add_up, &parts[i]) != 0) {
            return 1;
        }
    }
    long total = 0;
    for (int i = 0; i < t; i++) {
        pthread_join(workers[i], NULL);
        printf("Thread %d: %ld\n", i, parts[i].sum);
        total = total + parts[i].sum;
    }
    printf("Total: %ld\n", total);
    return 0;
}
