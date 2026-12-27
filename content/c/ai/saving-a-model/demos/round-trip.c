#include <stdio.h>

int main(void) {
    float weight = 1.98765432f, bias = 6.01234567f;
    FILE *file = fopen("tiny.model", "w+");
    if (file == NULL) {
        return 1;
    }
    fprintf(file, "%.9g %.9g\n", weight, bias);
    rewind(file);

    float w = 0, b = 0;
    int got = fscanf(file, "%f %f", &w, &b);
    fclose(file);
    printf("%d numbers: %.9g %.9g\n", got, w, b);
    printf("the same bits: %d\n", w == weight && b == bias);
    return 0;
}
