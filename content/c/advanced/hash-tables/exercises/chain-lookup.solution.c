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
    int size;
    int n;
    int q;
    scanf("%d %d", &size, &n);
    struct Table *table = table_new(size);
    if (table == NULL) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        int number;
        scanf("%d", &number);
        table_put(table, number, 0);
    }
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        int want;
        scanf("%d", &want);
        int looks = 0;
        struct Entry *found = table_get(table, want, &looks);
        printf("%d: %s, looks: %d\n", want, found ? "found" : "not found", looks);
    }
    table_free(table);
    return 0;
}
