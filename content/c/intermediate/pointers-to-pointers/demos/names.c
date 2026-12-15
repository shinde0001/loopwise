#include <stdio.h>

int main(void) {
    const char *names[3] = {"Nora", "Ben", "Alexandra"};
    char table[3][10] = {"Nora", "Ben", "Alexandra"};

    printf("%zu %zu\n", sizeof names, sizeof table);
    printf("%s %c\n", names[2], names[2][0]);
    return 0;
}
