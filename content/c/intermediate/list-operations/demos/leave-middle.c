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
    struct node *second = head->next;
    struct node *gone = second;
    head->next = second->next;
    free(gone);
    print_all(head);
    free_all(head);
    return 0;
}
