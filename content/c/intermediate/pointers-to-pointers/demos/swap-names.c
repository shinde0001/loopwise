#include <stdio.h>
#include <string.h>

int main(void) {
    const char *names[3] = {"Nora", "Ben", "Ada"};

    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2 - i; j++) {
            if (strcmp(names[j], names[j + 1]) > 0) {
                const char *spare = names[j];
                names[j] = names[j + 1];
                names[j + 1] = spare;
            }
        }
    }
    printf("%s %s %s\n", names[0], names[1], names[2]);
    return 0;
}
