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

struct node *find(struct node *head, int ticket) {
    for (struct node *cur = head; cur != NULL; cur = cur->next) {
        if (cur->ticket == ticket) {
            return cur;
        }
    }
    return NULL;
}

int insert_after(struct node *node, int ticket) {
    struct node *n = malloc(sizeof *n);
    if (n == NULL) {
        return 0;
    }
    n->ticket = ticket;
    n->next = node->next;
    node->next = n;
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

    struct node *where = find(head, 102);
    if (where != NULL && insert_after(where, 150)) {
        print_all(head);
    }
    free_all(head);
    return 0;
}
