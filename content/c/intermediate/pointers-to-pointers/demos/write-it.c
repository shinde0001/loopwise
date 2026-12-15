#include <stdio.h>
#include <string.h>

int main(void) {
    const char *names[] = {"Nora", "Ben", "Alexandra", "Tomas"};
    int count = sizeof names / sizeof names[0];

    for (int i = 0; i < count; i++) {
        printf("%s has %zu letters\n", names[i], strlen(names[i]));
    }
    return 0;
}
