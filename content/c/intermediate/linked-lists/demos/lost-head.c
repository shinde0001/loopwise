#include <stdio.h>
#include <stdlib.h>

struct node {
    int ticket;
    struct node *next;
};

int main(void) {
    struct node *head = NULL;
    for (int t = 101; t <= 103; t++) {
        struct node *n = malloc(sizeof *n);
        if (n == NULL) {
            return 1;
        }
        n->ticket = t;
        n->next = NULL;
        head = n;
    }
    int reachable = 0;
    for (struct node *cur = head; cur != NULL; cur = cur->next) {
        reachable++;
    }
    printf("3 nodes reserved, %d reachable\n", reachable);
    free(head);
    return 0;
}
