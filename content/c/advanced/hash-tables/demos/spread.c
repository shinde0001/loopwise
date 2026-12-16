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

int main(void) {
    int n = 1000;
    int sizes[3] = {16, 128, 1024};
    for (int s = 0; s < 3; s++) {
        struct Table *table = table_new(sizes[s]);
        if (table == NULL) {
            return 1;
        }
        unsigned int seed = 12345;
        for (int i = 0; i < n; i++) {
            seed = seed * 1103515245u + 12345u;
            table_put(table, (int)((seed >> 8) % 100000000), i);
        }
        long looks = 0;
        seed = 12345;
        for (int i = 0; i < n; i++) {
            seed = seed * 1103515245u + 12345u;
            int one = 0;
            table_get(table, (int)((seed >> 8) % 100000000), &one);
            looks += one;
        }
        printf("%4d buckets: longest chain %3d, average %.1f looks per search\n", sizes[s], longest_chain(table), (double)looks / n);
        table_free(table);
    }
    return 0;
}
