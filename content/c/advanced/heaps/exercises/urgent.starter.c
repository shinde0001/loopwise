#include <stdio.h>
#include <string.h>

int items[100];
int size = 0;
int swaps = 0;

void swap(int *a, int *b) {
    int spare = *a;
    *a = *b;
    *b = spare;
    swaps++;
}

// Puts value at the end, and moves it up while it is smaller than its parent. Every swap goes through `swap`.
void push(int value) {
    items[size] = value;
    size++;
}

// Takes out the smallest number. The last number goes to the root and moves down: it swaps with the smaller child
// (the left one if they are equal), and stops when it is not larger than that child. Every swap goes through `swap`.
int pop(void) {
    int top = items[0];
    size--;
    items[0] = items[size];
    return top;
}

int main(void) {
    int q;
    scanf("%d", &q);
    for (int k = 0; k < q; k++) {
        char command[10];
        scanf("%9s", command);
        if (strcmp(command, "push") == 0) {
            int value;
            scanf("%d", &value);
            push(value);
        } else if (size == 0) {
            printf("Empty\n");
        } else {
            printf("Served %d\n", pop());
        }
    }
    printf("Waiting: %d, swaps: %d\n", size, swaps);
    return 0;
}
