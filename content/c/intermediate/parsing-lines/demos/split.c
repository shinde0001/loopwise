#include <stdio.h>
#include <string.h>

int main(void) {
    char line[] = "Tom Rivers,-5\n";

    char *newline = strchr(line, '\n');
    if (newline != NULL) {
        *newline = '\0';
    }

    char *comma = strchr(line, ',');
    if (comma == NULL) {
        printf("No comma in [%s]\n", line);
        return 1;
    }
    *comma = '\0';
    printf("Name: [%s]\n", line);
    printf("Balance as text: [%s]\n", comma + 1);
    return 0;
}
