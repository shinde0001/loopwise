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

// Puts a customer at the FRONT of the chain of its bucket: index = number % size. Returns 1, or 0 if malloc fails.
int table_put(struct Table *table, int number, int balance) {
    (void)table;
    (void)number;
    (void)balance;
    return 0;
}

// Walks the chain of the bucket of `number`. Adds 1 to *looks for every entry that is compared. Returns the entry, or NULL.
struct Entry *table_get(const struct Table *table, int number, int *looks) {
    (void)table;
    (void)number;
    (void)looks;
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
