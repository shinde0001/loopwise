#include <stdio.h>
#include <stdlib.h>

struct node {
    int ticket;
    struct node *next;
};

void free_all(struct node *cur) {
    while (cur != NULL) {
        free(cur);
        cur = cur->next;
    }
}

int main(void) {
    struct node *second = malloc(sizeof *second);
    struct node *first = malloc(sizeof *first);
    if (first == NULL || second == NULL) {
        return 1;
    }
    second->ticket = 102;
    second->next = NULL;
    first->ticket = 101;
    first->next = second;

    free_all(first);
    printf("Done\n");
    return 0;
}
