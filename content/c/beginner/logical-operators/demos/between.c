#include <stdio.h>

int main(void) {
    int notes = 90;

    printf("Between 10 and 40: %d\n", notes >= 10 && notes <= 40);
    printf("Outside of it:     %d\n", notes < 10 || notes > 40);
    return 0;
}
