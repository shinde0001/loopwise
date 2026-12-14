#include <ctype.h>
#include <stdio.h>

int main(void) {
    char name[60] = "";

    fgets(name, sizeof name, stdin);
    // Print the first letter of every word as a capital letter.

    printf("\n");
    return 0;
}
