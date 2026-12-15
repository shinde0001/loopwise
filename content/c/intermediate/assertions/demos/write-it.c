#include <assert.h>
#include <stdio.h>

int take(int stock, int notes) {
    assert(notes > 0);
    assert(notes <= stock);
    return stock - notes;
}

int main(void) {
    int stock = 40;
    stock = take(stock, 3);
    printf("Stock: %d\n", stock);
    return 0;
}
