#include <stdio.h>
#include <stdlib.h>

struct node {
    int ticket;
    struct node *next;
};

int push(struct node **top, int ticket) {
    struct node *n = malloc(sizeof *n);
    if (n == NULL) {
        return 0;
    }
    n->ticket = ticket;
    n->next = *top;
    *top = n;
    return 1;
}

// Takes the top node off. Writes its ticket to *ticket and returns 1, or returns 0 if the stack is empty.
int pop(struct node **top, int *ticket) {
    struct node *gone = *top;
    if (gone == NULL) {
        return 0;
    }
    *ticket = gone->ticket;
    *top = gone->next;
    free(gone);
    return 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 0 || n > 100) {
        return 1;
    }
    struct node *top = NULL;
    for (int i = 0; i < n; i++) {
        char cmd;
        if (scanf(" %c", &cmd) != 1) {
            return 1;
        }
        if (cmd == 'p') {
            int value;
            if (scanf("%d", &value) != 1 || !push(&top, value)) {
                return 1;
            }
        } else {
            int value;
            if (pop(&top, &value)) {
                printf("Undone %d\n", value);
            } else {
                printf("Nothing to undo\n");
            }
        }
    }
    printf("Left:");
    int value;
    while (pop(&top, &value)) {
        printf(" %d", value);
    }
    printf("\n");
    return 0;
}
