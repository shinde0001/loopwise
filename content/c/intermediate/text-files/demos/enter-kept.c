#include <stdio.h>
#include <string.h>

int main(void) {
    FILE *out = fopen("names.txt", "w");
    if (out == NULL) {
        return 1;
    }
    fputs("Nora\n", out);
    fclose(out);

    char name[20] = "";
    FILE *in = fopen("names.txt", "r");
    if (in == NULL) {
        return 1;
    }
    if (fgets(name, sizeof name, in) != NULL) {
        printf("[%s] has length %zu\n", name, strlen(name));
        if (strcmp(name, "Nora") == 0) {
            printf("Found Nora\n");
        } else {
            printf("No Nora here\n");
        }
    }
    fclose(in);
    return 0;
}
