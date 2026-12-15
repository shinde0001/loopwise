#include <stdio.h>

int main(void) {
    FILE *out = fopen("customers.txt", "w");
    if (out == NULL) {
        return 1;
    }
    fputs("Nora 240\nBen x\nAda 1200\n", out);
    fclose(out);

    char line[100];
    char name[20];
    int balance = 0;
    FILE *in = fopen("customers.txt", "r");
    if (in == NULL) {
        return 1;
    }
    while (fgets(line, sizeof line, in) != NULL) {
        int filled = sscanf(line, "%19s %d", name, &balance);
        printf("sscanf filled %d: %s", filled, line);
    }
    fclose(in);
    return 0;
}
