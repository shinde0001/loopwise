#include <stdio.h>
#include <string.h>

int main(void) {
    const char *incoming[3] = {"Nora", "Ben", "Ada"};
    char buffer[20];
    const char *names[3];

    for (int i = 0; i < 3; i++) {
        strcpy(buffer, incoming[i]);
        names[i] = buffer;
    }
    printf("%s %s %s\n", names[0], names[1], names[2]);
    return 0;
}
