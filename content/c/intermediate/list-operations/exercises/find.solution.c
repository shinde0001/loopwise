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

// Returns the node with this ticket, or NULL if there is none.
struct node *find(struct node *head, int ticket) {
    for (struct node *cur = head; cur != NULL; cur = cur->next) {
        if (cur->ticket == ticket) {
            return cur;
        }
    }
    return NULL;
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
    struct node *found = find(head, query);
    if (found == NULL) {
        printf("Not found\n");
    } else if (found->next == NULL) {
        printf("Found %d, nobody behind\n", found->ticket);
    } else {
        printf("Found %d, behind: %d\n", found->ticket, found->next->ticket);
    }
    free_all(head);
    return 0;
}
