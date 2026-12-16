#include <stdio.h>

int items[3];
int size = 0;

void swap(int *a, int *b) {
    int spare = *a;
    *a = *b;
    *b = spare;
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
    int n;
    scanf("%d", &n);
    for (int k = 0; k < n; k++) {
        int amount;
        scanf("%d", &amount);
        // Keep only the three largest amounts so far in the heap. The root is the smallest of the three.
        if (size < 3) {
            items[size] = amount;
            size++;
        }
    }
    int count = size;
    int result[3];
    for (int k = count - 1; k >= 0; k--) {
        result[k] = pop();
    }
    printf("Top %d:", count);
    for (int k = 0; k < count; k++) {
        printf(" %d", result[k]);
    }
    printf("\n");
    return 0;
}
