#include <stdio.h>

int main(void) {
    int hour = 14;

    if (hour >= 9 && hour < 17) {
        printf("The counter is open\n");
    } else {
        printf("The counter is closed\n");
    }
    return 0;
}
