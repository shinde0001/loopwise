#include <ctype.h>
#include <stdio.h>

int main(void) {
    char name[60] = "";
    char before = ' ';

    fgets(name, sizeof name, stdin);
    for (int i = 0; name[i] != '\0' && name[i] != '\n'; i++) {
        if (before == ' ' && name[i] != ' ') {
            printf("%c", toupper((unsigned char)name[i]));
        }
        before = name[i];
    }
    printf("\n");
    return 0;
}
