#include <stdio.h>
#include <stdlib.h>

struct node {
    int ticket;
    struct node *next;
};

int pop(struct node **top) {
    struct node *gone = *top;
    int ticket = gone->ticket;
    *top = gone->next;
    free(gone);
    return ticket;
}

int main(void) {
    struct node *undo = NULL;
    printf("Undo takes back %d\n", pop(&undo));
    return 0;
}
