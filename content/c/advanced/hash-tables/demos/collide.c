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
    table_put(table, 15, 100);
    table_put(table, 22, 200);
    table_put(table, 36, 300);
    int looks = 0;
    table_get(table, 15, &looks);
    printf("bucket 1 holds three customers, and 15 needed %d looks\n", looks);
    table_free(table);
    return 0;
}
