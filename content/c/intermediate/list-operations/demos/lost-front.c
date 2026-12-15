#include <stdio.h>
#include <stdlib.h>

struct node {
    int ticket;
    struct node *next;
};

void insert_front(struct node *head, int ticket) {
    struct node *n = malloc(sizeof *n);
    if (n == NULL) {
        return;
    }
    n->ticket = ticket;
    n->next = head;
    head = n;
}

int main(void) {
    struct node *head = NULL;
    insert_front(head, 101);
    insert_front(head, 102);
    printf("The list is %s\n", head == NULL ? "empty" : "not empty");
    return 0;
}
