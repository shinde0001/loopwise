#include <stdio.h>

int main(void) {
    int notes = 80;
    int amount = 900;

    if (notes > 0)
        if (amount > 500)
            printf("Too much for one day\n");
    else
        printf("The machine is empty\n");
    return 0;
}
