#include <stdio.h>

struct node {
    int ticket;
    struct node *next;
};

int main(void) {
    struct node c = {103, NULL};
    struct node b = {102, &c};
    struct node a = {101, &b};
    struct node *head = &a;

    for (struct node *cur = head; cur != NULL; cur = cur->next) {
        printf("%d -> ", cur->ticket);
    }
    printf("end\n");
    return 0;
}
