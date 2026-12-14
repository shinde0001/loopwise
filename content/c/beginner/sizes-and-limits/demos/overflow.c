#include <stdio.h>

int main(void) {
    int views = 2147483647;

    printf("%d\n", views);
    views = views + 1;
    printf("%d\n", views);
    return 0;
}
