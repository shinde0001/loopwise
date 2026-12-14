#include <stdio.h>

int main(void) {
    char word[20] = "";

    printf("A word, please:\n");
    scanf("%19s", word);
    printf("You typed %s\n", word);
    return 0;
}
