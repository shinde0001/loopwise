#include <stdio.h>

void swap(int *a, int *b) {
    int spare = *a;
    *a = *b;
    *b = spare;
}

void push(int *items, int *size, int value) {
    int i = *size;
    items[i] = value;
    (*size)++;
    while (i > 0 && items[i] < items[(i - 1) / 2]) {
        swap(&items[i], &items[(i - 1) / 2]);
        i = (i - 1) / 2;
    }
}

int main(void) {
    int items[8];
    int size = 0;
    push(items, &size, 40);
    push(items, &size, 25);
    push(items, &size, 60);
    push(items, &size, 10);
    for (int i = 0; i < size; i++) {
        printf("%d ", items[i]);
    }
    printf("\n");
    return 0;
}
