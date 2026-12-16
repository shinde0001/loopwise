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
    if (part->count == 0) {
        return NULL;
    }
    int *best = malloc(sizeof *best);
    if (best == NULL) {
        return NULL;
    }
    *best = part->items[0];
    for (int i = 1; i < part->count; i++) {
        if (part->items[i] > *best) {
            *best = part->items[i];
        }
    }
    return best;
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
        at = at + parts[i].count;
        if (pthread_create(&workers[i], NULL, largest, &parts[i]) != 0) {
            return 1;
        }
    }
    int found = 0;
    int overall = 0;
    for (int i = 0; i < t; i++) {
        void *back = NULL;
        pthread_join(workers[i], &back);
        int *best = back;
        if (best == NULL) {
            printf("Thread %d: none\n", i);
            continue;
        }
        printf("Thread %d: %d\n", i, *best);
        if (!found || *best > overall) {
            overall = *best;
            found = 1;
        }
        free(best);
    }
    printf("Largest: %d\n", overall);
    return 0;
}
