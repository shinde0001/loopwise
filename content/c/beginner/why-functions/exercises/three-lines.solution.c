#include <stdio.h>

void show_line(void) {
    printf("====================\n");
}

int main(void) {
    show_line();
    printf("RECEIPT\n");
    show_line();
    printf("Paid out: 50\n");
    show_line();
    return 0;
}
