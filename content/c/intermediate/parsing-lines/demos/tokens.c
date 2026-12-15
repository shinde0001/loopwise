#include <stdio.h>
#include <string.h>

int main(void) {
    char line[] = "Nora,240,Station";
    char *field = strtok(line, ",");
    while (field != NULL) {
        printf("[%s]\n", field);
        field = strtok(NULL, ",");
    }
    printf("The line is now: [%s]\n", line);
    return 0;
}
