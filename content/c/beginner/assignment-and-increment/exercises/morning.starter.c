#include <stdio.h>

int main(void) {
    int box = 0;
    int customers = 0;
    int notes = 0;

    scanf("%d", &box);

    scanf("%d", &notes);
    // The first customer takes these notes. Change box and customers here.

    scanf("%d", &notes);
    // The second customer. The same again.

    printf("Notes: %d\n", box);
    printf("Customers: %d\n", customers);
    return 0;
}
