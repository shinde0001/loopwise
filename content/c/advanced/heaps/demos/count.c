#include <stdio.h>
#include <stdlib.h>

struct Ticket {
    int urgency;
    int number;
};

struct Heap {
    struct Ticket *items;
    int size;
    int capacity;
};

struct Heap *heap_new(int capacity) {
    struct Heap *heap = malloc(sizeof *heap);
    if (heap == NULL) {
        return NULL;
    }
    heap->items = malloc(capacity * sizeof *heap->items);
    if (heap->items == NULL) {
        free(heap);
        return NULL;
    }
    heap->size = 0;
    heap->capacity = capacity;
    return heap;
}

long comparisons = 0;

int more_urgent(struct Ticket a, struct Ticket b) {
    comparisons++;
    if (a.urgency != b.urgency) {
        return a.urgency < b.urgency;
    }
    return a.number < b.number;
}

void swap_tickets(struct Ticket *a, struct Ticket *b) {
    struct Ticket spare = *a;
    *a = *b;
    *b = spare;
}

int heap_push(struct Heap *heap, struct Ticket ticket) {
    if (heap->size == heap->capacity) {
        return 0;
    }
    int i = heap->size;
    heap->items[i] = ticket;
    heap->size++;
    while (i > 0) {
        int parent = (i - 1) / 2;
        if (!more_urgent(heap->items[i], heap->items[parent])) {
            break;
        }
        swap_tickets(&heap->items[i], &heap->items[parent]);
        i = parent;
    }
    return 1;
}

int heap_pop(struct Heap *heap, struct Ticket *out) {
    if (heap->size == 0) {
        return 0;
    }
    *out = heap->items[0];
    heap->size--;
    heap->items[0] = heap->items[heap->size];
    int i = 0;
    while (2 * i + 1 < heap->size) {
        int child = 2 * i + 1;
        if (child + 1 < heap->size && more_urgent(heap->items[child + 1], heap->items[child])) {
            child++;
        }
        if (!more_urgent(heap->items[child], heap->items[i])) {
            break;
        }
        swap_tickets(&heap->items[i], &heap->items[child]);
        i = child;
    }
    return 1;
}

int main(void) {
    int n = 1000;
    struct Ticket *scan = malloc(n * sizeof *scan);
    struct Heap *heap = heap_new(n);
    if (scan == NULL || heap == NULL) {
        return 1;
    }
    unsigned int seed = 12345;
    for (int i = 0; i < n; i++) {
        seed = seed * 1103515245u + 12345u;
        struct Ticket ticket = {(int)((seed >> 16) % 100), i};
        scan[i] = ticket;
        heap_push(heap, ticket);
    }
    long build = comparisons;
    comparisons = 0;
    long scan_looks = 0;
    for (int left = n; left > 0; left--) {
        int best = 0;
        for (int i = 1; i < left; i++) {
            if (more_urgent(scan[i], scan[best])) {
                best = i;
            }
        }
        scan[best] = scan[left - 1];
    }
    scan_looks = comparisons;
    printf("scanning the array each time: %ld comparisons\n", scan_looks);
    comparisons = 0;
    int served = 0;
    struct Ticket next;
    while (heap_pop(heap, &next)) {
        served++;
    }
    printf("the heap, %d customers: %ld comparisons\n", served, comparisons + build);
    free(scan);
    free(heap->items);
    free(heap);
    return 0;
}
