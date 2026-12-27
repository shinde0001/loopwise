#include <stdio.h>

int place(int i, int j, int inputs) {
    return i + j + inputs;
}

int main(void) {
    int outputs, inputs, i, j;
    if (scanf("%d %d %d %d", &outputs, &inputs, &i, &j) != 4) return 1;
    printf("%d weights, [%d][%d] is at place %d\n", outputs * inputs, i, j, place(i, j, inputs));
    return 0;
}
