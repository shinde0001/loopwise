#include <stdio.h>

int main(void) {
    int key = 4;

    if (key == 1) {
        printf("Your balance\n");
    } else if (key == 2) {
        printf("How much do you want?\n");
    } else if (key == 3) {
        printf("Your receipt\n");
    } else if (key == 4) {
        printf("Choose a new PIN\n");
    } else {
        printf("Unknown key\n");
    }
    return 0;
}
