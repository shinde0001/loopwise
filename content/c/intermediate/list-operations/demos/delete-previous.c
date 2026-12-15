#include <stdio.h>
#include <stdlib.h>

struct node {
    int ticket;
    struct node *next;
};

void print_all(const struct node *cur) {
    while (cur != NULL) {
        printf("%d -> ", cur->ticket);
        cur = cur->next;
    }
    printf("end\n");
}

void free_all(struct node *cur) {
    while (cur != NULL) {
        struct node *after = cur->next;
        free(cur);
        cur = after;
    }
}

int delete_ticket(struct node **head, int ticket) {
    struct node *previous = NULL;
    struct node *cur = *head;
    while (cur != NULL && cur->ticket != ticket) {
        previous = cur;
        cur = cur->next;
    }
    if (cur == NULL) {
        return 0;
    }
    if (previous == NULL) {
        *head = cur->next;
    } else {
        previous->next = cur->next;
    }
    free(cur);
    return 1;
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

    delete_ticket(&head, 101);
    delete_ticket(&head, 103);
    print_all(head);
    free_all(head);
    return 0;
}
