#include <ctype.h>
#include <stdio.h>

int main(void) {
    char name[20] = "";
    int length = 0;

    printf("Name on the card?\n");
    scanf("%19s", name);

    while (name[length] != '\0') {
        name[length] = toupper((unsigned char)name[length]);
        length++;
    }
    printf("%s has %d letters\n", name, length);
    return 0;
}
