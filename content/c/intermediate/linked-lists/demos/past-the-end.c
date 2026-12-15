#include <stdio.h>

struct node {
    int ticket;
    struct node *next;
};

int main(void) {
    struct node c = {103, NULL};
    struct node b = {102, &c};
    struct node a = {101, &b};

    struct node *cur = &a;
    while (cur != NULL) {
        cur = cur->next;
    }
    printf("Last ticket: %d\n", cur->ticket);
    return 0;
}
