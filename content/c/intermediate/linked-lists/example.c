#include <stdio.h>
#include <stdlib.h>

struct node {
    int ticket;
    struct node *next;
};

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
