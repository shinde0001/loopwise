#include <stdio.h>

int main(void) {
    int box = 60;
    int customers = 0;

    box -= 4;
    customers++;
    printf("%d notes, %d customers\n", box, customers);
    return 0;
}
