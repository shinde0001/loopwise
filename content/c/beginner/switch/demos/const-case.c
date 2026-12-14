#include <stdio.h>

int main(void) {
    const int exit_key = 9;
    int key = 9;

    switch (key) {
        case exit_key:
            printf("Goodbye\n");
            break;
        default:
            printf("Unknown key\n");
    }
    return 0;
}
