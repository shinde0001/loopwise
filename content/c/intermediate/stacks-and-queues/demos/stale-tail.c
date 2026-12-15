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

void enqueue(struct queue *q, int ticket) {
    struct node *n = malloc(sizeof *n);
    if (n == NULL) {
        return;
    }
    n->ticket = ticket;
    n->next = NULL;
    if (q->tail == NULL) {
        q->head = n;
    } else {
        q->tail->next = n;
    }
    q->tail = n;
}

int dequeue(struct queue *q) {
    struct node *gone = q->head;
    int ticket = gone->ticket;
    q->head = gone->next;
    free(gone);
    return ticket;
}

int main(void) {
    struct queue line = {NULL, NULL};
    enqueue(&line, 101);
    printf("Serving %d\n", dequeue(&line));
    enqueue(&line, 102);
    printf("Serving %d\n", dequeue(&line));
    return 0;
}
