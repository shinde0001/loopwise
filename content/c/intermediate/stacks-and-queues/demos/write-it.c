#include <stdio.h>

#define CAP 4

struct ring {
    int cells[CAP];
    int head;
    int size;
};

int ring_add(struct ring *r, int ticket) {
    if (r->size == CAP) {
        return 0;
    }
    r->cells[(r->head + r->size) % CAP] = ticket;
    r->size++;
    return 1;
}

int ring_serve(struct ring *r, int *ticket) {
    if (r->size == 0) {
        return 0;
    }
    *ticket = r->cells[r->head];
    r->head = (r->head + 1) % CAP;
    r->size--;
    return 1;
}

int main(void) {
    struct ring r = {{0}, 0, 0};
    int t;
    for (int i = 1; i <= 5; i++) {
        if (!ring_add(&r, 200 + i)) {
            printf("Full, %d must wait outside\n", 200 + i);
        }
    }
    for (int i = 0; i < 2; i++) {
        if (ring_serve(&r, &t)) {
            printf("Serving %d\n", t);
        }
    }
    ring_add(&r, 300);
    ring_add(&r, 301);
    printf("Head is at place %d, %d are waiting\n", r.head, r.size);
    return 0;
}
