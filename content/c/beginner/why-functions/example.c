#include <stdio.h>

void show_line(void) {
    printf("--------------------\n");
}

void show_header(void) {
    show_line();
    printf("MACHINE 7\n");
    show_line();
}

int main(void) {
    show_header();
    printf("Paid out:  50\n");
    printf("Fee:        2\n");
    show_line();
    return 0;
}
