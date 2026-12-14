#include <stdio.h>

int main(void) {
    int staff = 1;
    int owner = 0;
    int pin_ok = 0;

    if (staff || owner && pin_ok) {
        printf("The safe is open\n");
    } else {
        printf("The safe stays closed\n");
    }
    return 0;
}
