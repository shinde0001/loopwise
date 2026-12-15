#include <stdio.h>

#define CAP 3

struct ring {
    int cells[CAP];
    int head;
    int size;
};

// Puts the ticket at the back. Returns 1, or 0 if the ring is full.
int ring_add(struct ring *r, int ticket) {
    (void)r;
    (void)ticket;
    return 1;
}

// Takes the first ticket out. Writes it to *ticket and returns 1, or returns 0 if the ring is empty.
int ring_serve(struct ring *r, int *ticket) {
    (void)r;
    (void)ticket;
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 0 || n > 100) {
        return 1;
    }
    struct ring line = {{0}, 0, 0};
    int value;
    for (int i = 0; i < n; i++) {
        char cmd;
        if (scanf(" %c", &cmd) != 1) {
            return 1;
        }
        if (cmd == 'a') {
            if (scanf("%d", &value) != 1) {
                return 1;
            }
            if (!ring_add(&line, value)) {
                printf("Full\n");
            }
        } else if (ring_serve(&line, &value)) {
            printf("Serving %d\n", value);
        } else {
            printf("Nobody waiting\n");
        }
    }
    printf("Waiting:");
    while (ring_serve(&line, &value)) {
        printf(" %d", value);
    }
    printf("\n");
    return 0;
}
