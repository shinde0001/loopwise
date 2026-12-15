#include <stdio.h>

int main(void) {
    FILE *out = fopen("customers.txt", "w");
    if (out == NULL) {
        return 1;
    }
    fprintf(out, "Nora %d\n", 240);
    fputs("Ben 75\n", out);
    fclose(out);

    char line[50];
    FILE *in = fopen("customers.txt", "r");
    if (in == NULL) {
        return 1;
    }
    while (fgets(line, sizeof line, in) != NULL) {
        printf("Read: %s", line);
    }
    fclose(in);
    return 0;
}
