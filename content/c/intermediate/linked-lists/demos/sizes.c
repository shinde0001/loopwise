#include <stdio.h>

struct node {
    int ticket;
    struct node *next;
};

int main(void) {
    printf("int: %zu, pointer: %zu, node: %zu\n", sizeof(int), sizeof(struct node *), sizeof(struct node));
    return 0;
}
