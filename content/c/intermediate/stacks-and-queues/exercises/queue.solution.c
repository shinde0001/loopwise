#include <stdio.h>
#include <stdlib.h>

struct node {
    int ticket;
    struct node *next;
};

struct queue {
    struct node *head;
    struct node *tail;
};

// Puts a new node at the back. Returns 1, or 0 if there is no memory.
int enqueue(struct queue *q, int ticket) {
    struct node *n = malloc(sizeof *n);
    if (n == NULL) {
        return 0;
    }
    n->ticket = ticket;
    n->next = NULL;
    if (q->tail == NULL) {
        q->head = n;
    } else {
        q->tail->next = n;
    }
    q->tail = n;
    return 1;
}

int dequeue(struct queue *q, int *ticket) {
    struct node *gone = q->head;
    if (gone == NULL) {
        return 0;
    }
    *ticket = gone->ticket;
    q->head = gone->next;
    if (q->head == NULL) {
        q->tail = NULL;
    }
    free(gone);
    return 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 0 || n > 100) {
        return 1;
    }
    struct queue line = {NULL, NULL};
    int value;
    for (int i = 0; i < n; i++) {
        char cmd;
        if (scanf(" %c", &cmd) != 1) {
            return 1;
        }
        if (cmd == 'a') {
            if (scanf("%d", &value) != 1 || !enqueue(&line, value)) {
                return 1;
            }
        } else if (dequeue(&line, &value)) {
            printf("Serving %d\n", value);
        } else {
            printf("Nobody waiting\n");
        }
    }
    printf("Waiting:");
    while (dequeue(&line, &value)) {
        printf(" %d", value);
    }
    printf("\n");
    return 0;
}
