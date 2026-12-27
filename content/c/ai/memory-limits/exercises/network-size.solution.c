#include <stdio.h>

int main(void) {
    int inputs;
    int hidden;
    int outputs;
    int limit;
    scanf("%d %d %d %d", &inputs, &hidden, &outputs, &limit);
    int numbers = inputs * hidden + hidden * outputs + hidden + outputs;
    printf("float: %d bytes, %s\n", numbers * 4, numbers * 4 <= limit ? "fits" : "too large");
    printf("int8_t: %d bytes, %s\n", numbers, numbers <= limit ? "fits" : "too large");
    return 0;
}
