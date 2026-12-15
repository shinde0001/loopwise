#include <stdio.h>

int main(void) {
    char line[50] = "";
    FILE *in = fopen("customers.txt", "r");
    if (in == NULL) {
        perror("customers.txt");
    } else if (fgets(line, sizeof line, in) != NULL) {
        printf("First line: %s", line);
    }
    fclose(in);
    return 0;
}
