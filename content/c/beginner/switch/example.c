#include <stdio.h>

int main(void) {
    int key = 2;

    switch (key) {
        case 1:
            printf("Your balance\n");
            break;
        case 2:
            printf("How much do you want?\n");
            break;
        case 3:
        case 4:
            printf("This key is not in use yet\n");
            break;
        default:
            printf("Unknown key\n");
    }
    printf("Goodbye\n");
    return 0;
}
