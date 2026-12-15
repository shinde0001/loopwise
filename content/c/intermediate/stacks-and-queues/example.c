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

int push(struct node **top, int ticket) {
    struct node *n = malloc(sizeof *n);
    if (n == NULL) {
        return 0;
    }
    n->ticket = ticket;
    n->next = *top;
    *top = n;
    return 1;
}

int pop(struct node **top, int *ticket) {
    struct node *gone = *top;
    if (gone == NULL) {
        return 0;
    }
    *ticket = gone->ticket;
    *top = gone->next;
    free(gone);
    return 1;
}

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
    struct node *undo = NULL;
    struct queue line = {NULL, NULL};
    int t;
    for (int i = 1; i <= 3; i++) {
        push(&undo, i * 10);
        enqueue(&line, 100 + i);
    }
    pop(&undo, &t);
    printf("Undo takes back %d\n", t);
    dequeue(&line, &t);
    printf("Counter serves %d\n", t);
    dequeue(&line, &t);
    printf("Counter serves %d\n", t);
    while (pop(&undo, &t)) {
    }
    while (dequeue(&line, &t)) {
    }
    return 0;
}
