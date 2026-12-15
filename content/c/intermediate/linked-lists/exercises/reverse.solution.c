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

// Turns the list around and returns the new first node.
struct node *reverse(struct node *head) {
    struct node *before = NULL;
    while (head != NULL) {
        struct node *after = head->next;
        head->next = before;
        before = head;
        head = after;
    }
    return before;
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
    head = reverse(head);
    printf("Order:");
    for (const struct node *cur = head; cur != NULL; cur = cur->next) {
        printf(" %d", cur->value);
    }
    printf("\n");
    free_all(head);
    return 0;
}
