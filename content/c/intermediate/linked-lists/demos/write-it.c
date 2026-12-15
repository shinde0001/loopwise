#include <stdio.h>
#include <stdlib.h>

struct node {
    int ticket;
    struct node *next;
};

int count(const struct node *cur) {
    int n = 0;
    while (cur != NULL) {
        n++;
        cur = cur->next;
    }
    return n;
}

int main(void) {
    struct node *head = NULL;
    for (int t = 103; t >= 101; t--) {
        struct node *n = malloc(sizeof *n);
        if (n == NULL) {
            return 1;
        }
        n->ticket = t;
        n->next = head;
        head = n;
    }
    printf("Waiting: %d\n", count(head));

    while (head != NULL) {
        struct node *after = head->next;
        free(head);
        head = after;
    }
    return 0;
}
