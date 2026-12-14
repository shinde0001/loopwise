#include <stdio.h>

int main(void) {
    int yesterday = 100;
    int today = yesterday;
    yesterday = 7;
    printf("today: %d\n", today);
    return 0;
}
