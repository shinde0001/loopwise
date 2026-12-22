// file: log.h
#ifndef LOG_H
#define LOG_H
typedef struct Log Log;
/* A list of amounts that grows as needed. NULL when there is no memory.
   The caller owns it and calls log_destroy once. */
Log *log_create(void);
void log_destroy(Log *l);
/* Adds one amount. Gives back 0, or -1 when there is no memory.
   On -1 the log is unchanged. */
int log_add(Log *l, int amount);
int log_count(const Log *l);
int log_total(const Log *l);
#endif
// file: log.c
#include <stdlib.h>
#include "log.h"

struct Log {
    int *items;
    int count;
    int capacity;
};

Log *log_create(void) {
    Log *l = malloc(sizeof *l);
    if (l == NULL) return NULL;
    l->items = malloc(4 * sizeof *l->items);
    if (l->items == NULL) {
        free(l);
        return NULL;
    }
    l->count = 0;
    l->capacity = 4;
    return l;
}

void log_destroy(Log *l) {
    if (l == NULL) return;
    free(l->items);
    free(l);
}

int log_add(Log *l, int amount) {
    if (l->count == l->capacity) {
        int *bigger = realloc(l->items, (size_t)l->capacity * 2 * sizeof *bigger);
        if (bigger == NULL) return -1;
        l->items = bigger;
        l->capacity *= 2;
    }
    l->items[l->count++] = amount;
    return 0;
}

int log_count(const Log *l) {
    return l->count;
}

int log_total(const Log *l) {
    int sum = 0;
    for (int i = 0; i < l->count; i++) sum += l->items[i];
    return sum;
}
// file: main.c
#include <stdio.h>
#include "log.h"

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    Log *book = log_create();
    if (book == NULL) {
        printf("no log\n");
        return 1;
    }
    for (int i = 0; i < n; i++) {
        int amount;
        if (scanf("%d", &amount) != 1) break;
        if (log_add(book, amount) != 0) {
            printf("log full\n");
            break;
        }
    }
    printf("count: %d\ntotal: %d\n", log_count(book), log_total(book));
    log_destroy(book);
    return 0;
}
