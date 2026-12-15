#include <stdio.h>
#include <string.h>

int main(void) {
    char line[] = "Tom Rivers,Ada Lee,Ben Hall";
    char *person = strtok(line, ",");
    while (person != NULL) {
        char *first = strtok(person, " ");
        printf("First name: %s\n", first);
        person = strtok(NULL, ",");
    }
    return 0;
}
