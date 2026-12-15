#include <stdio.h>
#include <stdlib.h>

struct node {
    int value;
    struct node *next;
};

void free_all(struct node *cur) {
    while (cur != NULL) {
        struct node *after = cur->next;
        free(cur);
        cur = after;
    }
}

// The list has at least one node. Returns the largest value.
int largest(const struct node *head) {
    int best = head->value;
    for (const struct node *cur = head->next; cur != NULL; cur = cur->next) {
        if (cur->value > best) {
            best = cur->value;
        }
    }
    return best;
}
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) {
        return 1;
    }
    struct node *head = NULL;
    for (int i = 0; i < n; i++) {
        int value;
        if (scanf("%d", &value) != 1) {
            break;
        }
        struct node *node = malloc(sizeof *node);
        if (node == NULL) {
            free_all(head);
            return 1;
        }
        node->value = value;
        node->next = head;
        head = node;
    }
    printf("Largest: %d\n", largest(head));
    free_all(head);
    return 0;
}
