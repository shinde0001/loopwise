#include <stdio.h>
#include <stdlib.h>

struct node {
    int ticket;
    struct node *next;
};

int insert_front(struct node **head, int ticket) {
    struct node *n = malloc(sizeof *n);
    if (n == NULL) {
        return 0;
    }
    n->ticket = ticket;
    n->next = *head;
    *head = n;
    return 1;
}

void free_all(struct node *cur) {
    while (cur != NULL) {
        struct node *after = cur->next;
        free(cur);
        cur = after;
    }
}

// Puts the ticket in the right place, so that the list stays in ascending order.
// Returns 1 on success, 0 if there is no memory.
int insert_sorted(struct node **head, int ticket) {
    struct node **link = head;
    while (*link != NULL && (*link)->ticket < ticket) {
        link = &(*link)->next;
    }
    struct node *n = malloc(sizeof *n);
    if (n == NULL) {
        return 0;
    }
    n->ticket = ticket;
    n->next = *link;
    *link = n;
    return 1;
}
int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 0 || n > 100) {
        return 1;
    }
    int values[100];
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &values[i]) != 1) {
            return 1;
        }
    }
    int query;
    if (scanf("%d", &query) != 1) {
        return 1;
    }
    struct node *head = NULL;
    for (int i = n - 1; i >= 0; i--) {
        if (!insert_front(&head, values[i])) {
            free_all(head);
            return 1;
        }
    }
    if (!insert_sorted(&head, query)) {
        free_all(head);
        return 1;
    }
    printf("Queue:");
    for (const struct node *cur = head; cur != NULL; cur = cur->next) {
        printf(" %d", cur->ticket);
    }
    printf("\n");
    free_all(head);
    return 0;
}
