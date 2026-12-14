#include <stdio.h>

int main(void) {
    char name[20] = "";
    int i = 0;

    fgets(name, sizeof name, stdin);
    while (name[i] != '\0' && name[i] != '\n') {
        i++;
    }
    name[i] = '\0';
    printf("[%s]\n", name);
    return 0;
}
