#include <stdio.h>

int main(void) {
    char note[] = "Fee: 2 cents";

    note[5] = '3';
    printf("%s\n", note);
    return 0;
}
