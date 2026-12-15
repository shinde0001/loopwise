#include <stdio.h>

int main(void) {
    FILE *out = fopen("customers.txt", "w");
    if (out == NULL) {
        printf("Cannot open customers.txt\n");
        return 1;
    }
    fprintf(out, "Nora %d\n", 240);
    fprintf(out, "Ben %d\n", 75);
    fclose(out);

    FILE *in = fopen("customers.txt", "r");
    if (in == NULL) {
        printf("Cannot open customers.txt\n");
        return 1;
    }
    int c;
    while ((c = fgetc(in)) != EOF) {
        putchar(c);
    }
    fclose(in);
    return 0;
}
