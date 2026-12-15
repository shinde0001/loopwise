#include <stdio.h>

int main(void) {
    FILE *out = fopen("customers.txt", "w");
    if (out == NULL) {
        return 1;
    }
    fputs("Nora 240\nBen 75\n", out);
    fclose(out);

    char line[80] = "";
    FILE *in = fopen("customers.txt", "r");
    if (in == NULL) {
        return 1;
    }
    while (!feof(in)) {
        fgets(line, sizeof line, in);
        printf("Read: %s", line);
    }
    fclose(in);
    return 0;
}
