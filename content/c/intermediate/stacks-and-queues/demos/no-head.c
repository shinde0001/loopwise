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

struct node *enqueue(struct queue *q, int ticket) {
    struct node *n = malloc(sizeof *n);
    if (n == NULL) {
        return NULL;
    }
    n->ticket = ticket;
    n->next = NULL;
    if (q->tail != NULL) {
        q->tail->next = n;
    }
    q->tail = n;
    return n;
}

int main(void) {
    struct queue line = {NULL, NULL};
    struct node *a = enqueue(&line, 101);
    struct node *b = enqueue(&line, 102);
    if (line.head == NULL) {
        printf("Nobody is waiting\n");
    } else {
        printf("First in line: %d\n", line.head->ticket);
    }
    free(a);
    free(b);
    return 0;
}
