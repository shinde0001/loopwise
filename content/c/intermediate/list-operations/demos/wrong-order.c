#include <stdio.h>
#include <stdlib.h>

struct node {
    int ticket;
    struct node *next;
};

void free_all(struct node *cur) {
    while (cur != NULL) {
        struct node *after = cur->next;
        free(cur);
        cur = after;
    }
}

void delete_ticket(struct node **head, int ticket) {
    struct node **link = head;
    while ((*link)->ticket != ticket && *link != NULL) {
        link = &(*link)->next;
    }
    if (*link == NULL) {
        return;
    }
    struct node *gone = *link;
    *link = gone->next;
    free(gone);
}

int main(void) {
    struct node *head = NULL;
    for (int t = 104; t >= 101; t--) {
        struct node *n = malloc(sizeof *n);
        if (n == NULL) {
            free_all(head);
            return 1;
        }
        n->ticket = t;
        n->next = head;
        head = n;
    }

    delete_ticket(&head, 999);
    printf("Nothing to delete\n");
    free_all(head);
    return 0;
}
