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

int delete_ticket(struct node **head, int ticket) {
    struct node **link = head;
    while (*link != NULL && (*link)->ticket != ticket) {
        link = &(*link)->next;
    }
    if (*link == NULL) {
        return 0;
    }
    struct node *gone = *link;
    *link = gone->next;
    free(gone);
    return 1;
}

int main(void) {
    struct node *head = NULL;
    for (int t = 104; t >= 101; t--) {
        if (!insert_front(&head, t)) {
            return 1;
        }
    }
    printf("Deleted 102: %d\n", delete_ticket(&head, 102));
    printf("Deleted 999: %d\n", delete_ticket(&head, 999));
    for (struct node *cur = head; cur != NULL; cur = cur->next) {
        printf("%d -> ", cur->ticket);
    }
    printf("end\n");
    while (head != NULL) {
        struct node *after = head->next;
        free(head);
        head = after;
    }
    return 0;
}
