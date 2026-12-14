#include <stdio.h>

int main(void) {
    char name[6] = "Nora";
    int i = 0;

    while (name[i] != '\0') {
        printf("%c.", name[i]);
        i++;
    }
    printf("\nlength %d\n", i);
    return 0;
}
