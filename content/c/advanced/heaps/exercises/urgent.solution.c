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

void push(int value) {
    int i = size;
    items[i] = value;
    size++;
    while (i > 0 && items[i] < items[(i - 1) / 2]) {
        swap(&items[i], &items[(i - 1) / 2]);
        i = (i - 1) / 2;
    }
}

int pop(void) {
    int top = items[0];
    size--;
    items[0] = items[size];
    int i = 0;
    while (2 * i + 1 < size) {
        int child = 2 * i + 1;
        if (child + 1 < size && items[child + 1] < items[child]) {
            child++;
        }
        if (items[child] >= items[i]) {
            break;
        }
        swap(&items[i], &items[child]);
        i = child;
    }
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
