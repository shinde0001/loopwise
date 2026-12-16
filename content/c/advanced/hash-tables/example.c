#include <stdio.h>
#include <stdlib.h>

struct Entry {
    int number;
    int balance;
    struct Entry *next;
};

struct Table {
    struct Entry **buckets;
    int size;
    int count;
};

struct Table *table_new(int size) {
    struct Table *table = malloc(sizeof *table);
    if (table == NULL) {
        return NULL;
    }
    table->buckets = calloc(size, sizeof *table->buckets);
    if (table->buckets == NULL) {
        free(table);
        return NULL;
    }
    table->size = size;
    table->count = 0;
    return table;
}

int table_put(struct Table *table, int number, int balance) {
    struct Entry *entry = malloc(sizeof *entry);
    if (entry == NULL) {
        return 0;
    }
    unsigned int index = (unsigned int)number % (unsigned int)table->size;
    entry->number = number;
    entry->balance = balance;
    entry->next = table->buckets[index];
    table->buckets[index] = entry;
    table->count++;
    return 1;
}

struct Entry *table_get(const struct Table *table, int number, int *looks) {
    unsigned int index = (unsigned int)number % (unsigned int)table->size;
    for (struct Entry *entry = table->buckets[index]; entry != NULL; entry = entry->next) {
        (*looks)++;
        if (entry->number == number) {
            return entry;
        }
    }
    return NULL;
}

void table_free(struct Table *table) {
    for (int i = 0; i < table->size; i++) {
        struct Entry *entry = table->buckets[i];
        while (entry != NULL) {
            struct Entry *next = entry->next;
            free(entry);
            entry = next;
        }
    }
    free(table->buckets);
    free(table);
}

int main(void) {
    struct Table *table = table_new(7);
    if (table == NULL) {
        return 1;
    }
    int numbers[8] = {101, 202, 303, 404, 505, 606, 707, 811};
    for (int i = 0; i < 8; i++) {
        table_put(table, numbers[i], numbers[i] * 10);
    }
    for (int b = 0; b < table->size; b++) {
        printf("bucket %d:", b);
        for (struct Entry *e = table->buckets[b]; e != NULL; e = e->next) {
            printf(" %d", e->number);
        }
        printf("\n");
    }
    int wanted[2] = {202, 999};
    for (int i = 0; i < 2; i++) {
        int looks = 0;
        struct Entry *found = table_get(table, wanted[i], &looks);
        printf("%d: %s, looks: %d\n", wanted[i], found ? "found" : "not found", looks);
    }
    table_free(table);
    return 0;
}
