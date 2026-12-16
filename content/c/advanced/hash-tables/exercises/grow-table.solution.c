#include <stdio.h>
#include <stdlib.h>

struct Entry {
    int number;
    struct Entry *next;
};

struct Table {
    struct Entry **buckets;
    int size;
    int count;
};

// Doubles the number of buckets, and puts every entry into the bucket that it belongs to now.
// Walk the old buckets from 0 upwards and each chain from its front, and put each entry at the FRONT of its new chain.
int grow(struct Table *table) {
    int new_size = table->size * 2;
    struct Entry **fresh = calloc(new_size, sizeof *fresh);
    if (fresh == NULL) {
        return 0;
    }
    for (int b = 0; b < table->size; b++) {
        struct Entry *entry = table->buckets[b];
        while (entry != NULL) {
            struct Entry *next = entry->next;
            unsigned int index = (unsigned int)entry->number % (unsigned int)new_size;
            entry->next = fresh[index];
            fresh[index] = entry;
            entry = next;
        }
    }
    free(table->buckets);
    table->buckets = fresh;
    table->size = new_size;
    return 1;
}

// Puts a number at the FRONT of the chain of its bucket. Before that, if there are as many entries as buckets (or more), the table grows.
int table_put(struct Table *table, int number) {
    if (table->count >= table->size && !grow(table)) {
        return 0;
    }
    struct Entry *entry = malloc(sizeof *entry);
    if (entry == NULL) {
        return 0;
    }
    unsigned int index = (unsigned int)number % (unsigned int)table->size;
    entry->number = number;
    entry->next = table->buckets[index];
    table->buckets[index] = entry;
    table->count++;
    return 1;
}

int longest_chain(const struct Table *table) {
    int longest = 0;
    for (int b = 0; b < table->size; b++) {
        int length = 0;
        for (struct Entry *e = table->buckets[b]; e != NULL; e = e->next) {
            length++;
        }
        if (length > longest) {
            longest = length;
        }
    }
    return longest;
}

int looks_for(const struct Table *table, int number) {
    int looks = 0;
    unsigned int index = (unsigned int)number % (unsigned int)table->size;
    for (struct Entry *e = table->buckets[index]; e != NULL; e = e->next) {
        looks++;
        if (e->number == number) {
            return looks;
        }
    }
    return looks;
}

int main(void) {
    int size;
    int n;
    int numbers[200];
    scanf("%d %d", &size, &n);
    struct Table table;
    table.buckets = calloc(size, sizeof *table.buckets);
    table.size = size;
    table.count = 0;
    if (table.buckets == NULL) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        scanf("%d", &numbers[i]);
        table_put(&table, numbers[i]);
    }
    long total = 0;
    for (int i = 0; i < n; i++) {
        total += looks_for(&table, numbers[i]);
    }
    printf("Buckets: %d, longest chain: %d, total looks: %ld\n", table.size, longest_chain(&table), total);
    return 0;
}
