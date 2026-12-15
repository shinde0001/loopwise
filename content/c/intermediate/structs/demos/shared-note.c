#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct customer {
    char name[20];
    char *note;
};

int main(void) {
    struct customer a = {"Nora", NULL};
    a.note = malloc(5);
    if (a.note == NULL) {
        return 1;
    }
    strcpy(a.note, "gold");

    struct customer b = a;
    strcpy(b.name, "Ben");
    b.note[0] = 'c';
    printf("a: %s, %s\n", a.name, a.note);
    printf("b: %s, %s\n", b.name, b.note);
    free(a.note);
    return 0;
}
