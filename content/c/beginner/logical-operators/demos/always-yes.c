#include <stdio.h>

int main(void) {
    char key = 'n';

    if (key == 'y' || 'Y') {
        printf("Paying out\n");
    } else {
        printf("Cancelled\n");
    }
    return 0;
}
