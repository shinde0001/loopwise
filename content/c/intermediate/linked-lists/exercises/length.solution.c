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

// Returns how many nodes the list has.
int length(const struct node *head) {
    int count = 0;
    for (const struct node *cur = head; cur != NULL; cur = cur->next) {
        count++;
    }
    return count;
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
    printf("Waiting: %d\n", length(head));
    free_all(head);
    return 0;
}
