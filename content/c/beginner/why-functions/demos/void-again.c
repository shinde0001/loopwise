#include <stdio.h>

void show_line(void) {
    printf("----------\n");
}

int main(void) {
    void show_line(void);
    printf("Thank you\n");
    return 0;
}
