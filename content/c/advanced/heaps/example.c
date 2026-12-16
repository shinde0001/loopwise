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

int more_urgent(struct Ticket a, struct Ticket b) {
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
    struct Heap *heap = heap_new(10);
    if (heap == NULL) {
        return 1;
    }
    int urgency[6] = {3, 2, 3, 1, 2, 3};
    for (int i = 0; i < 6; i++) {
        struct Ticket ticket = {urgency[i], 101 + i};
        heap_push(heap, ticket);
    }
    struct Ticket next;
    while (heap_pop(heap, &next)) {
        printf("serve ticket %d (urgency %d)\n", next.number, next.urgency);
    }
    free(heap->items);
    free(heap);
    return 0;
}
