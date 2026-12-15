#include <stdio.h>

#define CHECK(c) do { if (!(c)) { printf("Line %d: %s is false\n", __LINE__, #c); } } while (0)

int main(void) {
    int stock = 40;
    int notes = 45;
    CHECK(notes <= stock);
    CHECK(stock > 0);
    printf("Done\n");
    return 0;
}
